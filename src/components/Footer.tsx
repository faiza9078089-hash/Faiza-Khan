import { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageView, options?: { sectionId?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#51443D]/10 bg-[#FFF9F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl text-[#51443D] cursor-pointer"
            >
              Loop &amp; Learn
            </button>
            <p className="mt-2 text-sm leading-relaxed text-[#51443D]/75">
              A calm, beginner-friendly guide to crochet stitches, abbreviations, and
              getting comfortable with your very first hook. All tutorials use US crochet terminology.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#51443D]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[40px] hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="min-h-[40px] hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4 cursor-pointer"
            >
              Learn Crochet
            </button>
            <button
              type="button"
              onClick={() => onNavigate('learn', { sectionId: 'abbreviations' })}
              className="min-h-[40px] hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4 cursor-pointer"
            >
              Abbreviations
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="min-h-[40px] hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4 cursor-pointer"
            >
              About
            </button>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#51443D]/10 pt-6 text-xs text-[#51443D]/65 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p>© {new Date().getFullYear()} Loop &amp; Learn. Educational beginner crochet guide.</p>
          <p>One stitch at a time.</p>
        </div>
      </div>
    </footer>
  );
}
