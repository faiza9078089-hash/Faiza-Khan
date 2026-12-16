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
      // Copies src/assets into dist/ and emits dist/404.html so static hosts
      // return real HTTP 404 for unknown URLs while still resolving asset URLs.
      {
        name: 'copy-unbundled-src-assets-and-404',
        apply: 'build',
        closeBundle(error?: Error): void {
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
                /<title>[\s\S]*?<\/title>/i,
                '<title>Page Not Found (404) — Loop &amp; Learn</title>'
              )
              .replace(
                '</head>',
                '    <meta name="robots" content="noindex, follow" />\n  </head>'
              );
            fs.writeFileSync(built404, notFoundHtml, 'utf-8');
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
