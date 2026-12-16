import { BlogSlug } from '../data/blogData';
import { PageView } from './Navbar';

interface FooterProps {
  onNavigate: (
    page: PageView,
    options?: { blogSlug?: BlogSlug; sectionId?: string }
  ) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#51443D]/10 bg-[#FFF9F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex min-h-[44px] items-center font-display text-2xl text-[#51443D]"
            >
              Loop &amp; Learn
            </a>
            <p className="mt-2 text-sm leading-relaxed text-[#51443D]/75">
              A calm, beginner-friendly guide to crochet stitches, abbreviations, and
              getting comfortable with your very first hook. All tutorials use US crochet terminology.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-6 text-sm font-semibold text-[#51443D]"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex min-h-[44px] items-center hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4"
            >
              Home
            </a>
            <a
              href="/learn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn');
              }}
              className="inline-flex min-h-[44px] items-center hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4"
            >
              Learn Crochet
            </a>
            <a
              href="/learn#abbreviations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { sectionId: 'abbreviations' });
              }}
              className="inline-flex min-h-[44px] items-center hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4"
            >
              Abbreviations
            </a>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="inline-flex min-h-[44px] items-center hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4"
            >
              Blog
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="inline-flex min-h-[44px] items-center hover:underline decoration-[#E8B7B2] decoration-2 underline-offset-4"
            >
              About
            </a>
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
