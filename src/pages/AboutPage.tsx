import { ArrowRight } from 'lucide-react';
import { AboutCrochetIllustration } from '../components/CrochetIllustrations';
import { PageView } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageView, options?: { sectionId?: string }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="animate-gentle-in">
      {/* Intro Story */}
      <section
        id="our-story"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#7A5450]">
              Our Story · Beginner-First Education
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-[#51443D] sm:text-5xl">
              A little about Loop &amp; Learn
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              Loop &amp; Learn was created to make learning crochet feel less
              confusing and a lot more enjoyable. We believe that anyone can
              learn this beautiful craft, even if they&apos;re starting with
              absolutely no experience.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              Our goal is simple: explain the basics, make crochet terminology
              easier to understand and help beginners feel confident enough to
              pick up a hook and start creating.
            </p>
            <nav
              aria-label="About page sections"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-[#51443D]"
            >
              <a
                href="#our-approach"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                How we teach
              </a>
              <a
                href="#encouragement"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                Start creating
              </a>
            </nav>
          </div>

          <div className="lg:col-span-6">
            <AboutCrochetIllustration />
          </div>
        </div>
      </section>

      {/* Why We Built It */}
      <section
        id="our-approach"
        className="scroll-mt-20 border-y border-[#51443D]/10 bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl text-[#51443D] sm:text-4xl">
              Designed for your very first stitches
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#51443D]/80">
              Too many tutorials jump straight into pattern shorthand without
              showing what each stitch actually looks like. Here is how we keep
              things calm and clear.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <h3 className="font-display text-2xl text-[#51443D]">
                Plain, friendly language
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Every instruction is written as if a helpful friend is sitting
                beside you, explaining what &ldquo;yarn over&rdquo; and
                &ldquo;pull up a loop&rdquo; mean without assuming prior skill.
              </p>
            </div>

            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <h3 className="font-display text-2xl text-[#51443D]">
                Accurate stitch visuals
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Each stitch pairs close-up photography of real yarn swatches with
                clear loop diagrams so you know exactly what your work should
                look like.
              </p>
            </div>

            <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-6">
              <h3 className="font-display text-2xl text-[#51443D]">
                A glossary you can revisit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
                Keep our Abbreviations Cheat Sheet open on your phone or laptop
                whenever you read a new pattern—no memorizing required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Encouragement Banner */}
      <section
        id="encouragement"
        className="scroll-mt-20 bg-[#B9C7B0]/25 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl text-[#51443D] sm:text-4xl">
            Don&apos;t worry, you&apos;ve got this!
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
            Your very first chain might feel wobbly, and that is completely
            normal. Keep practising one stitch at a time—you&apos;ll be amazed at
            what your hands can make.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3.5 sm:gap-4">
            <a
              href="/learn"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn');
              }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#51443D] px-6 py-3 text-base font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
            >
              <span>Explore the Stitch Guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/learn#abbreviations"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('learn', { sectionId: 'abbreviations' });
              }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-xl border border-[#51443D]/25 bg-white px-6 py-3 text-base font-semibold text-[#51443D] transition-colors hover:bg-[#FFF9F2]"
            >
              View Abbreviations Cheat Sheet
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
