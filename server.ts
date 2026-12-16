import 'dotenv/config';
import express from 'express';
import type { Express, NextFunction, Request, Response } from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  INDEXABLE_CANONICAL_PATHS,
  normalizeCanonicalOrigin,
  resolveRoute,
  type RouteMeta,
} from './src/config/routes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STATIC_ASSET_EXT_RE =
  /\.(?:js|mjs|cjs|ts|tsx|css|map|json|jpg|jpeg|png|gif|webp|avif|svg|ico|woff|woff2|ttf|eot|txt|xml)$/i;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSafeRequestHost(req: Request): string {
  const rawHost = (
    req.get('x-forwarded-host') ??
    req.get('host') ??
    'localhost:3000'
  )
    .split(',')[0]
    .trim();
  return /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(rawHost) ? rawHost : 'localhost:3000';
}

function getCanonicalOrigin(req: Request): string {
  const fromSiteUrl = process.env.SITE_URL
    ? normalizeCanonicalOrigin(process.env.SITE_URL)
    : null;
  if (fromSiteUrl) return fromSiteUrl;

  const fromAppUrl = process.env.APP_URL
    ? normalizeCanonicalOrigin(process.env.APP_URL)
    : null;
  if (fromAppUrl) return fromAppUrl;

  const requestHost = getSafeRequestHost(req);
  return normalizeCanonicalOrigin(requestHost) ?? 'https://localhost:3000';
}

function injectRouteHeadMeta(
  html: string,
  meta: RouteMeta,
  canonicalUrl?: string
): string {
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeKeywords = escapeHtml(meta.keywords);
  const safeCanonical = canonicalUrl ? escapeHtml(canonicalUrl) : null;

  // Strip any pre-existing canonical, og:url, or robots tags to guarantee zero duplicates
  let output = html
    .replace(/\s*<link\b[^>]*rel=["']canonical["'][^>]*\/?>/gi, '')
    .replace(/\s*<meta\b[^>]*property=["']og:url["'][^>]*\/?>/gi, '')
    .replace(/\s*<meta\b[^>]*name=["']robots["'][^>]*\/?>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?\/?>/i,
      `<meta name="keywords" content="${safeKeywords}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const extraHeadTags: string[] = [];
  if (meta.robots) {
    extraHeadTags.push(
      `<meta name="robots" content="${escapeHtml(meta.robots)}" />`
    );
  } else {
    extraHeadTags.push(`<meta name="robots" content="index, follow" />`);
  }

  if (safeCanonical) {
    extraHeadTags.push(`<link rel="canonical" href="${safeCanonical}" />`);
    extraHeadTags.push(
      `<meta property="og:url" content="${safeCanonical}" />`
    );
  }

  if (extraHeadTags.length > 0) {
    output = output.replace(
      '</head>',
      `    ${extraHeadTags.join('\n    ')}\n  </head>`
    );
  }

  return output;
}

function renderServerErrorHtml(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Something Went Wrong (500) — Loop &amp; Learn</title>
    <style>
      body {
        margin: 0;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #FFF9F2;
        color: #51443D;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        padding: 24px;
      }
      main {
        max-width: 560px;
        background: #FFFFFF;
        border: 1px solid rgba(81, 68, 61, 0.14);
        border-radius: 24px;
        padding: 40px 32px;
      }
      .kicker {
        margin: 0;
        font-size: 14px;
        font-weight: 700;
        color: #7A5450;
      }
      h1 {
        margin: 8px 0 0;
        font-size: 32px;
        line-height: 1.2;
        font-family: Georgia, serif;
      }
      p {
        margin: 16px 0 0;
        font-size: 16px;
        line-height: 1.65;
        color: rgba(81, 68, 61, 0.85);
      }
      .actions {
        margin-top: 28px;
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 10px 20px;
        border-radius: 12px;
        font-size: 14px;
        font-weight: 700;
        text-decoration: none;
      }
      .primary {
        background: #51443D;
        color: #FFF9F2;
      }
      .secondary {
        background: #FFF9F2;
        color: #51443D;
        border: 1px solid rgba(81, 68, 61, 0.25);
      }
    </style>
  </head>
  <body>
    <main>
      <p class="kicker">Error 500 · Internal Server Error</p>
      <h1>Our yarn got a little tangled.</h1>
      <p>
        We ran into an unexpected server error while loading this page. Please
        wait a moment and try again, or head back to the homepage.
      </p>
      <div class="actions">
        <a class="primary" href="/">Return to Homepage</a>
        <a class="secondary" href="/learn">Learn Crochet</a>
        <a class="secondary" href="/blog">Visit Blog</a>
      </div>
    </main>
  </body>
</html>`;
}

export async function createServerApp(options?: {
  isProd?: boolean;
  simulateError?: () => void;
}): Promise<Express> {
  const isProd = options?.isProd ?? process.env.NODE_ENV === 'production';
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  const distDir = path.resolve(__dirname, 'dist');
  const rootIndexPath = isProd
    ? path.join(distDir, 'index.html')
    : path.resolve(__dirname, 'index.html');

  let vite:
    | {
        middlewares: express.RequestHandler;
        transformIndexHtml: (url: string, html: string) => Promise<string>;
      }
    | undefined;

  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const staticMiddleware = express.static(distDir, {
      index: false,
      redirect: false,
    });
    app.use((req: Request, res: Response, next: NextFunction) => {
      const lower = (req.path || '/').toLowerCase();
      if (lower === '/index.html') {
        res.redirect(301, '/');
        return;
      }
      if (lower === '/404.html') {
        next();
        return;
      }
      staticMiddleware(req, res, next);
    });
  }

  // Optional hook used only by automated tests to exercise the 500 error boundary
  if (options?.simulateError) {
    app.get('/__test-internal-error', (_req, _res, next) => {
      try {
        options.simulateError!();
      } catch (err) {
        next(err);
      }
    });
  }

  // Serve robots.txt and sitemap.xml aligned with canonical HTTPS URLs
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = getCanonicalOrigin(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n');
    res.status(200).type('text/plain; charset=utf-8').send(body);
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = getCanonicalOrigin(req);
    const urls = INDEXABLE_CANONICAL_PATHS.map(
      (p) =>
        `  <url>\n    <loc>${escapeHtml(`${origin}${p}`)}</loc>\n  </url>`
    ).join('\n');
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      urls,
      '</urlset>',
      '',
    ].join('\n');
    res.status(200).type('application/xml; charset=utf-8').send(xml);
  });

  // Page router with real HTTP status codes (200, 301, 302, 404, 410)
  app.use(async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        res
          .status(405)
          .set('Allow', 'GET, HEAD')
          .type('text/plain')
          .send('Method Not Allowed');
        return;
      }

      const pathname = req.path || '/';

      // Do not serve HTML fallback for missing static assets (except /index.html which redirects 301 -> /)
      if (
        pathname.toLowerCase() !== '/index.html' &&
        (pathname.startsWith('/assets/') ||
          pathname.startsWith('/src/assets/') ||
          STATIC_ASSET_EXT_RE.test(pathname))
      ) {
        res.status(404).type('text/plain').send('404 Not Found');
        return;
      }

      const resolved = resolveRoute(pathname);

      // Single-hop canonical HTTPS + non-www redirect for non-localhost hosts
      const rawHost = getSafeRequestHost(req);
      const hostnameOnly = rawHost.split(':')[0].toLowerCase();
      const isLocalhost =
        hostnameOnly === 'localhost' || hostnameOnly === '127.0.0.1';
      const forwardedProto = (req.get('x-forwarded-proto') ?? req.protocol)
        .split(',')[0]
        .trim()
        .toLowerCase();
      const isPlainHttp = forwardedProto === 'http';
      const hasWwwPrefix = hostnameOnly.startsWith('www.');

      if (!isLocalhost && (isPlainHttp || hasWwwPrefix)) {
        const targetOrigin =
          normalizeCanonicalOrigin(rawHost) ?? getCanonicalOrigin(req);
        if (resolved.status === 301) {
          res.redirect(301, `${targetOrigin}${resolved.location}`);
          return;
        }
        if (resolved.status === 302) {
          res.redirect(302, `${targetOrigin}${resolved.location}`);
          return;
        }
        if (resolved.status === 200) {
          res.redirect(301, `${targetOrigin}${resolved.canonicalPath}`);
          return;
        }
        const safeFallbackPath = `/${pathname.replace(/^\/+/, '')}`;
        res.redirect(301, `${targetOrigin}${safeFallbackPath}`);
        return;
      }

      if (resolved.status === 301) {
        res.redirect(301, resolved.location);
        return;
      }

      if (resolved.status === 302) {
        res.redirect(302, resolved.location);
        return;
      }

      const templateHtml = await fs.readFile(rootIndexPath, 'utf-8');
      const origin = getCanonicalOrigin(req);

      let enrichedHtml: string;
      if (resolved.status === 200) {
        const canonicalUrl = `${origin}${resolved.canonicalPath}`;
        enrichedHtml = injectRouteHeadMeta(
          templateHtml,
          resolved.meta,
          canonicalUrl
        );
      } else {
        enrichedHtml = injectRouteHeadMeta(templateHtml, resolved.meta);
      }

      const finalHtml = vite
        ? await vite.transformIndexHtml(req.originalUrl, enrichedHtml)
        : enrichedHtml;

      if (resolved.status === 410) {
        res
          .status(410)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, nofollow',
            'Cache-Control': 'no-cache',
          })
          .send(finalHtml);
        return;
      }

      if (resolved.status === 404) {
        res
          .status(404)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': 'noindex, follow',
            'Cache-Control': 'no-cache',
          })
          .send(finalHtml);
        return;
      }

      res
        .status(200)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
        })
        .send(finalHtml);
    } catch (err) {
      next(err);
    }
  });

  // Global 500 Internal Server Error handler — never disguise server failures as 200 OK
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    console.error('[Loop & Learn Server Error]', err);
    if (res.headersSent) {
      return;
    }

    res.status(500).set('Cache-Control', 'no-store');
    if (req.path.startsWith('/api/') || req.accepts(['html', 'json']) === 'json') {
      res.json({ error: 'Internal Server Error', status: 500 });
      return;
    }
    res.type('text/html; charset=utf-8').send(renderServerErrorHtml());
  });

  return app;
}

const isEntrypoint =
  process.argv[1] && path.resolve(process.argv[1]) === __filename;

if (isEntrypoint) {
  const port = Number(process.env.PORT) || 3000;
  createServerApp()
    .then((app) => {
      app.listen(port, '0.0.0.0', () => {
        console.log(`Loop & Learn server listening on http://0.0.0.0:${port}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start Loop & Learn server:', err);
      process.exit(1);
    });
}
