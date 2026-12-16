import { ArrowLeft, BookOpen, Home, Newspaper } from 'lucide-react';
import { PageView, RouteBlogSlug, RouteStitchId } from '../config/routes';

interface NotFoundPageProps {
  requestedPath: string;
  onNavigate: (
    page: PageView,
    options?: {
      stitchId?: RouteStitchId;
      blogSlug?: RouteBlogSlug;
      sectionId?: string;
    }
  ) => void;
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="animate-gentle-in mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="rounded-3xl border border-[#51443D]/12 bg-white p-5 sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#7A5450]">
              Error 404 · Page Not Found
            </p>
            <h1
              id="not-found-heading"
              className="mt-2 font-display text-3xl leading-[1.15] text-[#51443D] sm:text-5xl"
            >
              Oops! This stitch doesn&apos;t exist.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              We couldn&apos;t find the page{' '}
              <span className="font-mono text-sm font-semibold text-[#51443D] break-all">
                {requestedPath}
              </span>
              . It may have been typed with a typo, or that loop may have
              unravelled.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#51443D]/75 sm:text-base">
              No worries—pick up your hook again from one of the helpful links
              below.
            </p>

            {/* Primary CTA + Learning & Blog Navigation Links */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-6 py-3 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
              >
                <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Return to Homepage</span>
              </a>

              <a
                href="/learn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('learn');
                }}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#51443D]/25 bg-[#FFF9F2] px-5 py-3 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#F3E9DF]"
              >
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Learn Crochet Stitches</span>
              </a>

              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('blog');
                }}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#51443D]/25 bg-white px-5 py-3 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#FFF9F2]"
              >
                <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Visit the Crochet Blog</span>
              </a>
            </div>
          </div>

          {/* Warm Branded Yarn & Unravelled Loop SVG Illustration */}
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[280px] rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <svg
                viewBox="0 0 240 200"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration of a wooden crochet hook beside a softly unravelled dusty pink yarn loop"
              >
                <rect width="240" height="200" rx="16" fill="#FFF9F2" />
                {/* Soft pastel backdrop shapes */}
                <circle cx="82" cy="96" r="46" fill="#DCD4EF" opacity="0.55" />
                <circle cx="152" cy="112" r="38" fill="#B9C7B0" opacity="0.45" />

                {/* Yarn ball */}
                <circle
                  cx="82"
                  cy="96"
                  r="34"
                  fill="#E8B7B2"
                  stroke="#51443D"
                  strokeWidth="2.5"
                />
                <path
                  d="M54 88c18-10 38-8 56 4M52 104c18 10 38 8 56-4M68 66c10 18 10 42 0 60"
                  fill="none"
                  stroke="#51443D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.7"
                />

                {/* Unravelled wandering yarn tail */}
                <path
                  d="M114 106c20 10 24-22 44-16c18 5 12 34 32 32c14-1 22-14 28-26"
                  fill="none"
                  stroke="#C97C76"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Wooden crochet hook resting diagonally */}
                <g transform="translate(115 44) rotate(28)">
                  <rect
                    x="0"
                    y="0"
                    width="96"
                    height="9"
                    rx="4.5"
                    fill="#D4A97E"
                    stroke="#51443D"
                    strokeWidth="2"
                  />
                  <path
                    d="M0 4.5c-8 0-12-5-7-9c3-2 7 0 6 4"
                    fill="none"
                    stroke="#51443D"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </g>

                <text
                  x="120"
                  y="174"
                  textAnchor="middle"
                  fill="#51443D"
                  fontSize="14"
                  fontFamily="Nunito Sans, sans-serif"
                  fontWeight="700"
                >
                  404 · Dropped Loop
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Helpful Stitch Shortcuts */}
        <div className="mt-10 border-t border-[#51443D]/10 pt-6">
          <p className="text-xs font-bold text-[#7A5450]">
            Popular starting points
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-[#51443D]">
            <a
              href="/learn/ch"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { stitchId: 'ch' });
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
              <span>Chain Stitch (ch)</span>
            </a>
            <a
              href="/learn/sc"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { stitchId: 'sc' });
              }}
              className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
            >
              Single Crochet (sc)
            </a>
            <a
              href="/learn#abbreviations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { sectionId: 'abbreviations' });
              }}
              className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
            >
              Abbreviations Cheat Sheet
            </a>
            <a
              href="/blog/beginners-guide-to-crochet"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog-article', {
                  blogSlug: 'beginners-guide-to-crochet',
                });
              }}
              className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
            >
              Ultimate Beginner&apos;s Guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
