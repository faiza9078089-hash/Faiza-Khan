import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PageView } from '../config/routes';
import { BlogSlug } from '../data/blogData';

export type { PageView };

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (
    page: PageView,
    options?: { blogSlug?: BlogSlug; sectionId?: string }
  ) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleLinkClick = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, { sectionId });
  };

  // Close mobile menu when route page changes (e.g., browser back/forward)
  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  // Close mobile menu on Escape key and restore focus to the hamburger trigger
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const isBlogActive = currentPage === 'blog' || currentPage === 'blog-article';

  return (
    <header className="sticky top-0 z-40 border-b border-[#51443D]/10 bg-[#FFF9F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex min-h-[44px] items-center font-display text-[1.375rem] sm:text-2xl tracking-tight text-[#51443D] whitespace-nowrap shrink-0"
        >
          Loop &amp; Learn
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#51443D]/80"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
              currentPage === 'home'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            Home
          </a>
          <a
            href="/learn"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('learn');
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
              currentPage === 'learn'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            Learn Crochet
          </a>
          <a
            href="/learn#abbreviations"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('learn', 'abbreviations');
            }}
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#51443D]"
          >
            Cheat Sheet
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('blog');
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
              isBlogActive
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            Blog
          </a>
          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors ${
              currentPage === 'about'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            About
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('learn')}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#51443D] px-5 py-2 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Learning
          </button>

          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#51443D]/15 bg-white text-[#51443D] transition-colors active:bg-[#F7EFE7] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Tap-outside backdrop & Mobile Navigation Drawer */}
      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close navigation menu backdrop"
            tabIndex={-1}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-[#51443D]/20 backdrop-blur-[1px] md:hidden"
          />
          <nav
            id="mobile-navigation-menu"
            aria-label="Mobile navigation"
            className="relative z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#51443D]/10 bg-[#FFF9F2] px-4 py-4 shadow-lg md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('home');
                }}
                className={`flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                  currentPage === 'home'
                    ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                    : 'text-[#51443D]/90 hover:bg-white active:bg-white'
                }`}
              >
                Home
              </a>
              <a
                href="/learn"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('learn');
                }}
                className={`flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                  currentPage === 'learn'
                    ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                    : 'text-[#51443D]/90 hover:bg-white active:bg-white'
                }`}
              >
                Learn Crochet
              </a>
              <a
                href="/learn#abbreviations"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('learn', 'abbreviations');
                }}
                className="flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold text-[#51443D]/90 hover:bg-white active:bg-white transition-colors"
              >
                Abbreviations Cheat Sheet
              </a>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('blog');
                }}
                className={`flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                  isBlogActive
                    ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                    : 'text-[#51443D]/90 hover:bg-white active:bg-white'
                }`}
              >
                Blog
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('about');
                }}
                className={`flex min-h-[46px] items-center rounded-xl px-4 text-base font-semibold transition-colors ${
                  currentPage === 'about'
                    ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                    : 'text-[#51443D]/90 hover:bg-white active:bg-white'
                }`}
              >
                About
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('learn')}
                className="mt-2 min-h-[48px] w-full rounded-xl bg-[#51443D] px-5 text-center text-base font-semibold text-[#FFF9F2] transition-colors active:bg-[#3F342E] cursor-pointer"
              >
                Start Learning
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
