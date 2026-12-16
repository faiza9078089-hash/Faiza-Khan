import { ArrowRight, BookOpen, Eye, Type } from 'lucide-react';
import {
  HeroCrochetComposition,
  IntroCrochetIllustration,
} from '../components/HomeIllustrations';
import { PageView } from '../components/Navbar';
import { StitchCard } from '../components/StitchCard';
import { RouteStitchId } from '../config/routes';
import { STITCH_SUMMARIES } from '../data/stitchSummaries';

interface HomePageProps {
  onNavigate: (
    page: PageView,
    options?: { stitchId?: RouteStitchId; sectionId?: string }
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToBasics = () => {
    const el = document.getElementById('basics-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Section 2: Hero Section */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold text-[#7A5450]">
              Beginner Crochet Guide · US Terminology
            </p>
            <h1 className="mt-3 font-display text-[2.125rem] leading-[1.12] tracking-tight text-[#51443D] sm:text-5xl lg:text-[3.5rem]">
              Your first loop starts here.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              New to crochet? Don&apos;t worry! Learn the basic stitches, understand
              crochet abbreviations and start creating something beautiful, one
              stitch at a time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="/learn/ch"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('learn', { stitchId: 'ch' });
                }}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-6 py-3 text-base font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E] active:bg-[#3F342E] whitespace-nowrap shrink-0"
              >
                <span>Start Learning</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#basics-grid"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToBasics();
                }}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl border border-[#51443D]/25 bg-white px-6 py-3 text-base font-semibold text-[#51443D] transition-colors hover:border-[#51443D]/50 hover:bg-[#F7EFE7] active:bg-[#F7EFE7] whitespace-nowrap shrink-0"
              >
                Explore the Stitches
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroCrochetComposition />
          </div>
        </div>
      </section>

      {/* Section 3: Introduction */}
      <section
        id="what-is-crochet"
        className="scroll-mt-20 border-y border-[#51443D]/10 bg-[#DCD4EF]/35 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <IntroCrochetIllustration />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl leading-tight text-[#51443D] sm:text-4xl">
                So, what exactly is crochet?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
                Crochet is a creative craft where you use a hook and yarn to make
                fabric, accessories and all kinds of handmade creations. It might
                look complicated at first, but every beautiful crochet project
                starts with a few simple stitches.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#51443D]/80">
                Unlike knitting, which uses two needles and holds lots of live
                loops at once, crochet uses just one hook and one active loop at
                a time—making it forgiving, relaxing, and easy to pick up.
              </p>

              <div className="mt-7">
                <a
                  href="/learn"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('learn');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#51443D] underline decoration-[#E8B7B2] decoration-2 underline-offset-8 transition-colors hover:text-[#7A5450]"
                >
                  <span>Visit the Crochet Stitch Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Start With the Basics */}
      <section
        id="basics-grid"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight text-[#51443D] sm:text-4xl">
            Let&apos;s learn the basics!
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#51443D]/80 sm:text-lg">
            Every crochet project begins with understanding a few essential
            stitches. Let&apos;s start with the ones you&apos;ll see most often.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STITCH_SUMMARIES.map((stitch) => (
            <StitchCard
              key={stitch.id}
              stitch={stitch}
              actionLabel="Learn More"
              href={`/learn/${stitch.id}`}
              onSelect={(stitchId) =>
                onNavigate('learn', { stitchId, sectionId: 'stitch-detail' })
              }
            />
          ))}
        </div>
      </section>

      {/* Section 5: How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 border-t border-[#51443D]/10 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-[#51443D] sm:text-4xl">
              Learning crochet is easier than you think.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#51443D]/80">
              No complicated jargon—just three calm steps whenever you meet a new
              stitch in a pattern.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8B7B2]/45 text-[#51443D]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-[#51443D]">
                01. Pick a stitch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Choose a stitch you want to understand, starting from your very
                first foundation chain or jumping straight to taller stitches.
              </p>
            </div>

            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCD4EF]/70 text-[#51443D]">
                <Type className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-[#51443D]">
                02. Learn its abbreviation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Understand what short pattern letters like <span className="font-mono font-semibold">sc</span>,{' '}
                <span className="font-mono font-semibold">hdc</span>, and{' '}
                <span className="font-mono font-semibold">dc</span> actually stand for.
              </p>
            </div>

            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B9C7B0]/55 text-[#51443D]">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-2xl text-[#51443D]">
                03. See how it&apos;s made
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Follow the clear stitch photos, loop diagrams, and short numbered
                instructions at your own pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Encouragement / CTA */}
      <section className="border-t border-[#51443D]/10 bg-[#E8B7B2]/25 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl leading-tight text-[#51443D] sm:text-4xl">
            Every expert was once a beginner.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
            Take your time, practise each stitch and remember that every little
            loop counts.
          </p>
          <div className="mt-8">
            <a
              href="/learn/ch"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { stitchId: 'ch' });
              }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-7 py-3 text-base font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E] active:bg-[#3F342E] whitespace-nowrap"
            >
              <span>Let&apos;s Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
