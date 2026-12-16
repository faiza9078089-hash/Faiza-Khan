import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type PageView = 'home' | 'learn' | 'about';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, options?: { sectionId?: string }) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, { sectionId });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#51443D]/10 bg-[#FFF9F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-2xl tracking-tight text-[#51443D] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Loop &amp; Learn
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#51443D]/80"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('learn')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'learn'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            Learn Crochet
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('learn', 'abbreviations')}
            className="py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#51443D] cursor-pointer"
          >
            Cheat Sheet
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('about')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              currentPage === 'about'
                ? 'text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8'
                : 'hover:text-[#51443D]'
            }`}
          >
            About
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('learn')}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#51443D] px-5 py-2 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start Learning
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#51443D]/15 bg-white text-[#51443D] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#51443D]/10 bg-[#FFF9F2] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`min-h-[44px] rounded-xl px-4 text-left text-base font-semibold transition-colors ${
                currentPage === 'home'
                  ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                  : 'text-[#51443D]/85 hover:bg-white'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('learn')}
              className={`min-h-[44px] rounded-xl px-4 text-left text-base font-semibold transition-colors ${
                currentPage === 'learn'
                  ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                  : 'text-[#51443D]/85 hover:bg-white'
              }`}
            >
              Learn Crochet
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('learn', 'abbreviations')}
              className="min-h-[44px] rounded-xl px-4 text-left text-base font-semibold text-[#51443D]/85 hover:bg-white transition-colors"
            >
              Abbreviations Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('about')}
              className={`min-h-[44px] rounded-xl px-4 text-left text-base font-semibold transition-colors ${
                currentPage === 'about'
                  ? 'bg-[#E8B7B2]/35 text-[#51443D]'
                  : 'text-[#51443D]/85 hover:bg-white'
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('learn')}
              className="mt-2 min-h-[44px] rounded-xl bg-[#51443D] px-5 text-center text-base font-semibold text-[#FFF9F2]"
            >
              Start Learning
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
