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
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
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

  if (rawPath === '/learn') {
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

  // Update browser tab title per route
  useEffect(() => {
    if (currentPage === 'blog') {
      document.title = 'The Loop & Learn Blog — Loop & Learn';
    } else if (currentPage === 'blog-article') {
      const article = getArticleBySlug(activeBlogSlug);
      document.title = article
        ? `${article.title} — Loop & Learn`
        : 'Blog — Loop & Learn';
    } else if (currentPage === 'learn') {
      document.title = 'The Crochet Stitch Guide — Loop & Learn';
    } else if (currentPage === 'about') {
      document.title = 'About — Loop & Learn';
    } else {
      document.title = "Loop & Learn — A Beginner's Guide to Crochet";
    }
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
