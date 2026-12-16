import { BookOpen, Home, Newspaper } from 'lucide-react';
import {
  GoneRouteEntry,
  PageView,
  RouteBlogSlug,
  RouteStitchId,
} from '../config/routes';

interface GonePageProps {
  entry: GoneRouteEntry;
  onNavigate: (
    page: PageView,
    options?: {
      stitchId?: RouteStitchId;
      blogSlug?: RouteBlogSlug;
      sectionId?: string;
    }
  ) => void;
}

export function GonePage({ entry, onNavigate }: GonePageProps) {
  return (
    <section
      aria-labelledby="gone-heading"
      className="animate-gentle-in mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="rounded-3xl border border-[#51443D]/12 bg-white p-5 sm:p-12">
        <p className="text-sm font-semibold text-[#7A5450]">
          HTTP 410 · Permanently Removed
        </p>
        <h1
          id="gone-heading"
          className="mt-2 font-display text-3xl leading-tight text-[#51443D] sm:text-4xl"
        >
          {entry.heading}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
          {entry.message}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-6 py-2.5 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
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
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#51443D]/25 bg-[#FFF9F2] px-5 py-2.5 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#F3E9DF]"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Explore Stitch Guide</span>
          </a>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#51443D]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#FFF9F2]"
          >
            <Newspaper className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Visit the Blog</span>
          </a>
        </div>
      </div>
    </section>
  );
}
