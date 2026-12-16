/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, PageView } from './components/Navbar';
import {
  BLOG_ARTICLES,
  BlogSlug,
  getArticleBySlug,
} from './data/blogData';
import { StitchId } from './data/crochetData';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { HomePage } from './pages/HomePage';
import { LearnCrochetPage } from './pages/LearnCrochetPage';

interface RouteState {
  page: PageView;
  blogSlug: BlogSlug;
  sectionId: string | null;
}

function parseLocation(): RouteState {
  const rawPath =
    window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const hash = window.location.hash ? window.location.hash.slice(1) : null;

  if (rawPath === '/blog') {
    return {
      page: 'blog',
      blogSlug: BLOG_ARTICLES[0].slug,
      sectionId: hash,
    };
  }

  if (rawPath.startsWith('/blog/')) {
    const slug = rawPath.slice('/blog/'.length);
    const matched = getArticleBySlug(slug);
    if (matched) {
      return {
        page: 'blog-article',
        blogSlug: matched.slug,
        sectionId: hash,
      };
    }
    return {
      page: 'blog',
      blogSlug: BLOG_ARTICLES[0].slug,
      sectionId: null,
    };
  }

  if (rawPath === '/learn' || rawPath === '/learn-crochet') {
    return {
      page: 'learn',
      blogSlug: BLOG_ARTICLES[0].slug,
      sectionId: hash,
    };
  }

  if (rawPath === '/about') {
    return {
      page: 'about',
      blogSlug: BLOG_ARTICLES[0].slug,
      sectionId: hash,
    };
  }

  return {
    page: 'home',
    blogSlug: BLOG_ARTICLES[0].slug,
    sectionId: hash,
  };
}

function buildUrl(
  page: PageView,
  options?: { blogSlug?: BlogSlug; sectionId?: string }
): string {
  const hash = options?.sectionId ? `#${options.sectionId}` : '';
  switch (page) {
    case 'learn':
      return `/learn${hash}`;
    case 'blog':
      return `/blog${hash}`;
    case 'blog-article':
      return `/blog/${options?.blogSlug ?? BLOG_ARTICLES[0].slug}${hash}`;
    case 'about':
      return `/about${hash}`;
    case 'home':
    default:
      return `/${hash}`;
  }
}

const PAGE_SUMMARIES: Record<Exclude<PageView, 'blog-article'>, string> = {
  home: 'Start learning crochet from your first loop. Explore six essential US stitches, beginner guides, and step-by-step tutorials on Loop & Learn.',
  learn:
    'Master six basic US crochet stitches—ch, sl st, sc, hdc, dc, and tr—with clear photos, arrow step diagrams, and an abbreviations cheat sheet.',
  blog: 'Read the Loop & Learn Blog for beginner crochet guides, stitch anatomy lessons, and step-by-step fixes for common beginner mistakes.',
  about:
    'Learn why Loop & Learn was created to teach crochet in plain, encouraging language with accurate stitch visuals and US terminology.',
};

export default function App() {
  const initialRoute = parseLocation();
  const [currentPage, setCurrentPage] = useState<PageView>(initialRoute.page);
  const [activeBlogSlug, setActiveBlogSlug] = useState<BlogSlug>(
    initialRoute.blogSlug
  );
  const [activeStitchId, setActiveStitchId] = useState<StitchId>('ch');
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(
    initialRoute.sectionId
  );

  // Normalize any non-canonical URL (e.g. trailing slash, uppercase, or legacy path) to a clean URL
  useEffect(() => {
    const cleanPath = buildUrl(currentPage, { blogSlug: activeBlogSlug });
    if (window.location.pathname !== cleanPath || window.location.search) {
      const hash = window.location.hash || '';
      window.history.replaceState({}, '', `${cleanPath}${hash}`);
    }
  }, [currentPage, activeBlogSlug]);

  const handleNavigate = (
    page: PageView,
    options?: { stitchId?: StitchId; blogSlug?: BlogSlug; sectionId?: string }
  ) => {
    const targetSlug = options?.blogSlug ?? activeBlogSlug;
    setCurrentPage(page);
    if (options?.blogSlug) {
      setActiveBlogSlug(options.blogSlug);
    }
    if (options?.stitchId) {
      setActiveStitchId(options.stitchId);
    }

    const nextUrl = buildUrl(page, {
      blogSlug: targetSlug,
      sectionId: options?.sectionId,
    });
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

  // Handle browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation();
      setCurrentPage(next.page);
      setActiveBlogSlug(next.blogSlug);
      setPendingSectionId(next.sectionId);
      if (!next.sectionId) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update browser tab title, SEO meta tags, and canonical URL per route
  useEffect(() => {
    let title = "Loop & Learn — A Beginner's Guide to Crochet";
    let description = PAGE_SUMMARIES.home;
    let keywords =
      'crochet for beginners, how to crochet, basic crochet stitches, learn to crochet, crochet abbreviations';

    if (currentPage === 'blog') {
      title = 'The Loop & Learn Blog — Crochet Guides & Tips';
      description = PAGE_SUMMARIES.blog;
      keywords =
        'crochet for beginners, how to crochet, basic crochet stitches, common crochet mistakes, learn to crochet';
    } else if (currentPage === 'blog-article') {
      const article = getArticleBySlug(activeBlogSlug);
      if (article) {
        title = `${article.title} — Loop & Learn`;
        description = article.metaDescription;
        keywords = [
          ...article.seoKeywords.mainKeywords,
          article.seoKeywords.additionalKeyword,
        ].join(', ');
      }
    } else if (currentPage === 'learn') {
      title = 'The Crochet Stitch Guide — Basic Stitches & Abbreviations';
      description = PAGE_SUMMARIES.learn;
      keywords =
        'basic crochet stitches, crochet stitches, crochet abbreviations, single crochet, double crochet, half double crochet';
    } else if (currentPage === 'about') {
      title = 'About Loop & Learn — Beginner Crochet Education';
      description = PAGE_SUMMARIES.about;
      keywords =
        'learn to crochet, crochet for beginners, beginner crochet guide';
    }

    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const cleanPath = buildUrl(currentPage, { blogSlug: activeBlogSlug });
    const canonicalUrl = `${window.location.origin}${cleanPath}`;
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    setMeta('name', 'description', description);
    setMeta('name', 'keywords', keywords);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
  }, [currentPage, activeBlogSlug]);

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
  }, [currentPage, pendingSectionId]);

  const activeArticle =
    getArticleBySlug(activeBlogSlug) ?? BLOG_ARTICLES[0];

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F2] text-[#51443D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#51443D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF9F2]"
      >
        Skip to main content
      </a>

      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'learn' && (
          <LearnCrochetPage
            activeStitchId={activeStitchId}
            onSelectStitch={setActiveStitchId}
          />
        )}
        {currentPage === 'blog' && <BlogPage onNavigate={handleNavigate} />}
        {currentPage === 'blog-article' && (
          <BlogArticlePage
            article={activeArticle}
            onNavigate={handleNavigate}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
