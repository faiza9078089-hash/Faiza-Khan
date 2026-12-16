/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import {
  BLOG_SLUGS,
  GoneRouteEntry,
  normalizeCanonicalOrigin,
  PageView,
  resolveRoute,
  RouteBlogSlug,
  RouteMeta,
  RouteStitchId,
} from './config/routes';
import { HomePage } from './pages/HomePage';

const LearnCrochetPage = lazy(() =>
  import('./pages/LearnCrochetPage').then((m) => ({
    default: m.LearnCrochetPage,
  }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const BlogArticlePage = lazy(() =>
  import('./pages/BlogArticlePage').then((m) => ({
    default: m.BlogArticlePage,
  }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const GonePage = lazy(() =>
  import('./pages/GonePage').then((m) => ({ default: m.GonePage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

interface ActiveRouteState {
  status: 200 | 404 | 410;
  page: PageView;
  stitchId: RouteStitchId;
  blogSlug: RouteBlogSlug;
  canonicalPath: string;
  requestedPath: string;
  goneEntry?: GoneRouteEntry;
  meta: RouteMeta;
  sectionId: string | null;
}

function parseBrowserRoute(): ActiveRouteState {
  const rawPathname = window.location.pathname || '/';
  const rawHash = window.location.hash ? window.location.hash.slice(1) : null;
  const resolved = resolveRoute(rawPathname);

  if (resolved.status === 301 || resolved.status === 302) {
    const [targetPath, targetHash] = resolved.location.split('#');
    const finalResolved = resolveRoute(targetPath || '/');
    const cleanTargetUrl = targetHash
      ? `${targetPath}#${targetHash}`
      : resolved.location;
    window.history.replaceState({}, '', cleanTargetUrl);

    if (finalResolved.status === 200) {
      return {
        status: 200,
        page: finalResolved.page,
        stitchId: finalResolved.stitchId ?? 'ch',
        blogSlug: finalResolved.blogSlug ?? BLOG_SLUGS[0],
        canonicalPath: finalResolved.canonicalPath,
        requestedPath: finalResolved.canonicalPath,
        meta: finalResolved.meta,
        sectionId: targetHash || rawHash,
      };
    }
  }

  if (resolved.status === 410) {
    return {
      status: 410,
      page: 'gone',
      stitchId: 'ch',
      blogSlug: BLOG_SLUGS[0],
      canonicalPath: resolved.requestedPath,
      requestedPath: resolved.requestedPath,
      goneEntry: resolved.entry,
      meta: resolved.meta,
      sectionId: null,
    };
  }

  if (resolved.status === 404) {
    return {
      status: 404,
      page: 'not-found',
      stitchId: 'ch',
      blogSlug: BLOG_SLUGS[0],
      canonicalPath: resolved.requestedPath,
      requestedPath: resolved.requestedPath,
      meta: resolved.meta,
      sectionId: null,
    };
  }

  if (resolved.status === 200) {
    return {
      status: 200,
      page: resolved.page,
      stitchId: resolved.stitchId ?? 'ch',
      blogSlug: resolved.blogSlug ?? BLOG_SLUGS[0],
      canonicalPath: resolved.canonicalPath,
      requestedPath: resolved.canonicalPath,
      meta: resolved.meta,
      sectionId: rawHash,
    };
  }

  // Fallback safeguard (unreachable for valid ResolvedRoute variants)
  const fallback = resolveRoute('/');
  if (fallback.status === 200) {
    return {
      status: 200,
      page: 'home',
      stitchId: 'ch',
      blogSlug: BLOG_SLUGS[0],
      canonicalPath: '/',
      requestedPath: '/',
      meta: fallback.meta,
      sectionId: rawHash,
    };
  }

  return {
    status: 404,
    page: 'not-found',
    stitchId: 'ch',
    blogSlug: BLOG_SLUGS[0],
    canonicalPath: rawPathname,
    requestedPath: rawPathname,
    meta: {
      title: 'Page Not Found (404) — Loop & Learn',
      description:
        "Oops! This stitch doesn't exist. Return to the Loop & Learn homepage, stitch guide, or beginner crochet blog.",
      keywords: 'loop and learn, 404 page not found',
      robots: 'noindex, follow',
    },
    sectionId: null,
  };
}

function buildPageUrl(
  page: PageView,
  options?: {
    stitchId?: RouteStitchId;
    blogSlug?: RouteBlogSlug;
    sectionId?: string;
  }
): string {
  const hash = options?.sectionId ? `#${options.sectionId}` : '';
  switch (page) {
    case 'learn':
      return options?.stitchId
        ? `/learn/${options.stitchId}${hash}`
        : `/learn${hash}`;
    case 'blog':
      return `/blog${hash}`;
    case 'blog-article':
      return `/blog/${options?.blogSlug ?? BLOG_SLUGS[0]}${hash}`;
    case 'about':
      return `/about${hash}`;
    case 'home':
    default:
      return `/${hash}`;
  }
}

function resolveClientCanonicalOrigin(): string {
  const envSiteUrl = import.meta.env.VITE_SITE_URL as string | undefined;
  if (envSiteUrl) {
    const normalizedEnv = normalizeCanonicalOrigin(envSiteUrl);
    if (normalizedEnv) return normalizedEnv;
  }

  const serverCanonicalHref = document
    .querySelector('link[rel="canonical"]')
    ?.getAttribute('href');
  if (serverCanonicalHref) {
    const normalizedServer = normalizeCanonicalOrigin(serverCanonicalHref);
    if (normalizedServer) return normalizedServer;
  }

  return (
    normalizeCanonicalOrigin(window.location.origin) ?? 'https://localhost'
  );
}

const CLIENT_CANONICAL_ORIGIN = resolveClientCanonicalOrigin();

export default function App() {
  const [routeState, setRouteState] = useState<ActiveRouteState>(() =>
    parseBrowserRoute()
  );
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(
    () => parseBrowserRoute().sectionId
  );

  const handleNavigate = (
    page: PageView,
    options?: {
      stitchId?: RouteStitchId;
      blogSlug?: RouteBlogSlug;
      sectionId?: string;
    }
  ) => {
    const nextUrl = buildPageUrl(page, options);
    const [nextPath] = nextUrl.split('#');
    const resolved = resolveRoute(nextPath || '/');

    if (resolved.status === 200) {
      setRouteState({
        status: 200,
        page: resolved.page,
        stitchId: options?.stitchId ?? resolved.stitchId ?? 'ch',
        blogSlug:
          options?.blogSlug ?? resolved.blogSlug ?? BLOG_SLUGS[0],
        canonicalPath: resolved.canonicalPath,
        requestedPath: resolved.canonicalPath,
        meta: resolved.meta,
        sectionId: options?.sectionId ?? null,
      });
    }

    const currentFullUrl = `${window.location.pathname}${window.location.hash}`;
    if (currentFullUrl !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }

    if (options?.sectionId) {
      setPendingSectionId(options.sectionId);
    } else {
      setPendingSectionId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectStitch = (stitchId: RouteStitchId) => {
    handleNavigate('learn', { stitchId });
  };

  // Handle browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseBrowserRoute();
      setRouteState(next);
      setPendingSectionId(next.sectionId);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update browser tab title, SEO meta tags, robots directives, and canonical URL per route
  useEffect(() => {
    const { meta, status, canonicalPath } = routeState;
    document.title = meta.title;

    const setMeta = (
      attr: 'name' | 'property',
      key: string,
      content: string
    ) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const removeMeta = (attr: 'name' | 'property', key: string) => {
      const el = document.querySelector(`meta[${attr}="${key}"]`);
      if (el) el.remove();
    };

    setMeta('name', 'description', meta.description);
    setMeta('name', 'keywords', meta.keywords);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    if (status === 200) {
      const canonicalUrl = `${CLIENT_CANONICAL_ORIGIN}${canonicalPath}`;
      const existingCanonicals = Array.from(
        document.querySelectorAll('link[rel="canonical"]')
      );
      existingCanonicals.slice(1).forEach((el) => el.remove());

      let canonicalEl = existingCanonicals[0];
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonicalUrl);
      setMeta('property', 'og:url', canonicalUrl);
      setMeta('name', 'robots', 'index, follow');

      if (
        routeState.page !== 'blog-article' &&
        !document.getElementById('route-structured-data')
      ) {
        const scriptEl = document.createElement('script');
        scriptEl.id = 'route-structured-data';
        scriptEl.type = 'application/ld+json';
        scriptEl.textContent = JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': `${CLIENT_CANONICAL_ORIGIN}/#organization`,
            name: 'Loop & Learn',
            url: `${CLIENT_CANONICAL_ORIGIN}/`,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${CLIENT_CANONICAL_ORIGIN}/#website`,
            url: `${CLIENT_CANONICAL_ORIGIN}/`,
            name: 'Loop & Learn',
            publisher: { '@id': `${CLIENT_CANONICAL_ORIGIN}/#organization` },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url: canonicalUrl,
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': `${CLIENT_CANONICAL_ORIGIN}/#website` },
          },
        ]);
        document.head.appendChild(scriptEl);
      }
    } else {
      document
        .querySelectorAll('link[rel="canonical"]')
        .forEach((el) => el.remove());
      document.getElementById('route-structured-data')?.remove();
      removeMeta('property', 'og:url');
      setMeta('name', 'robots', meta.robots ?? 'noindex, follow');
    }
  }, [routeState]);

  // Smooth scroll to anchor sections when requested
  useEffect(() => {
    if (!pendingSectionId) return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById(pendingSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingSectionId(null);
    }, 60);

    return () => window.clearTimeout(timer);
  }, [routeState.page, routeState.stitchId, pendingSectionId]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F2] text-[#51443D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#51443D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF9F2]"
      >
        Skip to main content
      </a>

      <Navbar currentPage={routeState.page} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {routeState.page === 'home' && <HomePage onNavigate={handleNavigate} />}
        {routeState.page !== 'home' && (
          <Suspense
            fallback={
              <div
                aria-busy="true"
                className="mx-auto min-h-[65vh] max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
              />
            }
          >
            {routeState.page === 'learn' && (
              <LearnCrochetPage
                activeStitchId={routeState.stitchId}
                onSelectStitch={handleSelectStitch}
              />
            )}
            {routeState.page === 'blog' && (
              <BlogPage onNavigate={handleNavigate} />
            )}
            {routeState.page === 'blog-article' && (
              <BlogArticlePage
                blogSlug={routeState.blogSlug}
                onNavigate={handleNavigate}
              />
            )}
            {routeState.page === 'about' && (
              <AboutPage onNavigate={handleNavigate} />
            )}
            {routeState.page === 'gone' && routeState.goneEntry && (
              <GonePage
                entry={routeState.goneEntry}
                onNavigate={handleNavigate}
              />
            )}
            {routeState.page === 'not-found' && (
              <NotFoundPage
                requestedPath={routeState.requestedPath}
                onNavigate={handleNavigate}
              />
            )}
          </Suspense>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
