import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/, strips JSON-LD/canonical from 404.html,
      // and emits sitemap.xml + robots.txt when a canonical origin env var is configured.
      {
        name: 'copy-unbundled-src-assets-and-404',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const builtIndex = path.join(distDir, 'index.html');
          const built404 = path.join(distDir, '404.html');
          if (fs.existsSync(builtIndex)) {
            const indexHtml = fs.readFileSync(builtIndex, 'utf-8');
            const notFoundHtml = indexHtml
              .replace(/\s*<link\b[^>]*rel=["']canonical["'][^>]*\/?>/gi, '')
              .replace(/\s*<meta\b[^>]*property=["']og:url["'][^>]*\/?>/gi, '')
              .replace(/\s*<meta\b[^>]*name=["']robots["'][^>]*\/?>/gi, '')
              .replace(
                /\s*<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,
                ''
              )
              .replace(
                /<title>[\s\S]*?<\/title>/i,
                '<title>Page Not Found (404) — Loop &amp; Learn</title>'
              )
              .replace(
                '</head>',
                '    <meta name="robots" content="noindex, follow" />\n  </head>'
              );
            fs.writeFileSync(built404, notFoundHtml, 'utf-8');
          }

          const rawBuildOrigin =
            process.env.SITE_URL ||
            process.env.APP_URL ||
            process.env.VERCEL_PROJECT_PRODUCTION_URL ||
            process.env.VERCEL_URL ||
            '';
          if (rawBuildOrigin && fs.existsSync(distDir)) {
            const { normalizeCanonicalOrigin } = await import(
              './src/config/routes.ts'
            );
            const { buildRobotsTxt, buildSitemapXml } = await import(
              './src/config/seo.ts'
            );
            const origin = normalizeCanonicalOrigin(rawBuildOrigin);
            if (origin) {
              fs.writeFileSync(
                path.join(distDir, 'sitemap.xml'),
                buildSitemapXml(origin),
                'utf-8'
              );
              fs.writeFileSync(
                path.join(distDir, 'robots.txt'),
                buildRobotsTxt(origin),
                'utf-8'
              );
            }
          }
        },
      },
    ],
    build: {
      minify: true,
      cssMinify: true,
      target: 'es2022',
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
