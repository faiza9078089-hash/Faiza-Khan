import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  StepDiagramArtwork,
  StitchAnatomyDiagram,
} from '../components/CrochetIllustrations';
import { StitchCard } from '../components/StitchCard';
import { StitchImage } from '../components/StitchImage';
import {
  ABBREVIATIONS,
  STITCHES,
  StitchId,
  US_UK_TERMS,
} from '../data/crochetData';

interface LearnCrochetPageProps {
  activeStitchId: StitchId;
  onSelectStitch: (id: StitchId) => void;
}

type StitchFilter = 'all' | 'foundation' | 'fabric';
type GlossaryCategory = 'All' | 'Basic Stitch' | 'Pattern Term' | 'Action';

export function LearnCrochetPage({
  activeStitchId,
  onSelectStitch,
}: LearnCrochetPageProps) {
  const [stitchFilter, setStitchFilter] = useState<StitchFilter>('all');
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] =
    useState<GlossaryCategory>('All');

  const currentIndex = useMemo(
    () => STITCHES.findIndex((s) => s.id === activeStitchId),
    [activeStitchId]
  );
  const activeStitch = STITCHES[currentIndex >= 0 ? currentIndex : 0];

  // Reset step walkthrough to Step 1 whenever the user picks a different stitch
  useEffect(() => {
    setActiveStepIndex(0);
  }, [activeStitch.id]);

  const filteredStitches = useMemo(() => {
    if (stitchFilter === 'all') return STITCHES;
    return STITCHES.filter((s) => s.category === stitchFilter);
  }, [stitchFilter]);

  const filteredAbbreviations = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return ABBREVIATIONS.filter((entry) => {
      const matchesCategory =
        glossaryCategory === 'All' || entry.category === glossaryCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        entry.abbr.toLowerCase().includes(q) ||
        entry.fullName.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q)
      );
    });
  }, [glossaryQuery, glossaryCategory]);

  const handleOpenStitchTutorial = (id: StitchId) => {
    onSelectStitch(id);
    const detailEl = document.getElementById('stitch-detail');
    if (detailEl) {
      detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const prevStitch =
    currentIndex > 0 ? STITCHES[currentIndex - 1] : null;
  const nextStitch =
    currentIndex < STITCHES.length - 1 ? STITCHES[currentIndex + 1] : null;

  const currentStep =
    activeStitch.steps[activeStepIndex] ?? activeStitch.steps[0];

  return (
    <div className="animate-gentle-in pb-16">
      {/* Page Introduction */}
      <section className="border-b border-[#51443D]/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#7A5450]">
              Step-by-Step Stitch Library · US Terminology
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight text-[#51443D] sm:text-5xl">
              The Crochet Stitch Guide
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#51443D]/85 sm:text-lg">
              Everything you need to know about the basic crochet stitches, all
              in one place.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#51443D]/75 sm:text-base">
              Crochet patterns use short abbreviations—like{' '}
              <span className="font-mono font-semibold text-[#51443D]">ch</span>{' '}
              for chain or{' '}
              <span className="font-mono font-semibold text-[#51443D]">sc</span>{' '}
              for single crochet—so instructions stay neat and easy to follow.
              Start with Stitch 1 and work your way up at your own pace.
            </p>

            {/* Quick Section Anchor Links */}
            <nav
              aria-label="Quick section links"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold text-[#51443D]"
            >
              <a
                href="#stitch-library"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                Stitch Library
              </a>
              <a
                href="#stitch-detail"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                Step-by-Step Tutorial
              </a>
              <a
                href="#us-uk-terms"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                US vs. UK Terms
              </a>
              <a
                href="#abbreviations"
                className="inline-flex min-h-[44px] items-center underline decoration-[#E8B7B2] decoration-2 underline-offset-4 hover:text-[#7A5450]"
              >
                Abbreviations Cheat Sheet
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* Stitch Library Grid */}
      <section
        id="stitch-library"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-12 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl text-[#51443D] sm:text-3xl">
              Six Essential Stitches
            </h2>
            <p className="mt-1 text-sm text-[#51443D]/75">
              Ordered from the simplest starting loops to taller, airier stitches.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter crochet stitches"
            className="flex flex-wrap sm:inline-flex w-full sm:w-auto items-center gap-1 rounded-xl border border-[#51443D]/10 bg-white p-1 self-start"
          >
            <button
              type="button"
              onClick={() => setStitchFilter('all')}
              className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-2.5 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stitchFilter === 'all'
                  ? 'bg-[#51443D] text-[#FFF9F2]'
                  : 'text-[#51443D]/80 hover:text-[#51443D]'
              }`}
            >
              All Stitches
            </button>
            <button
              type="button"
              onClick={() => setStitchFilter('foundation')}
              className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-2.5 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stitchFilter === 'foundation'
                  ? 'bg-[#51443D] text-[#FFF9F2]'
                  : 'text-[#51443D]/80 hover:text-[#51443D]'
              }`}
            >
              Start &amp; Join
            </button>
            <button
              type="button"
              onClick={() => setStitchFilter('fabric')}
              className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-2.5 sm:px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stitchFilter === 'fabric'
                  ? 'bg-[#51443D] text-[#FFF9F2]'
                  : 'text-[#51443D]/80 hover:text-[#51443D]'
              }`}
            >
              Fabric Stitches
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStitches.map((stitch) => (
            <StitchCard
              key={stitch.id}
              stitch={stitch}
              actionLabel="View Tutorial"
              showDifficulty
              href={`/learn/${stitch.id}`}
              onSelect={handleOpenStitchTutorial}
            />
          ))}
        </div>
      </section>

      {/* Individual Stitch Detail Section */}
      <section
        id="stitch-detail"
        className="mx-auto mt-14 sm:mt-16 max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#51443D]/12 bg-white p-4 sm:p-8 lg:p-10">
          {/* Quick Stitch Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#51443D]/10 pb-6">
            <div>
              <p className="text-xs font-semibold text-[#51443D]/70">
                Stitch Tutorial{' '}
                <span className="tabular-nums">
                  {activeStitch.order} of {STITCHES.length}
                </span>
              </p>
              <h2 className="mt-1 font-display text-3xl text-[#51443D] sm:text-4xl">
                {activeStitch.name}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select a stitch tutorial"
              className="flex w-full sm:w-auto flex-wrap gap-1.5 rounded-xl bg-[#FFF9F2] p-1.5 border border-[#51443D]/10"
            >
              {STITCHES.map((s) => {
                const isSelected = s.id === activeStitch.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectStitch(s.id)}
                    className={`min-h-[44px] min-w-[44px] flex-1 sm:flex-initial rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#51443D] text-[#FFF9F2]'
                        : 'text-[#51443D]/80 hover:bg-white hover:text-[#51443D]'
                    }`}
                  >
                    <span className="font-mono">{s.abbreviation}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Unboxed Metadata Bar */}
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#51443D]/80">
            <span>
              Abbreviation:{' '}
              <strong className="font-mono text-[#51443D]">
                {activeStitch.abbreviation}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Level:{' '}
              <strong className="text-[#51443D]">
                {activeStitch.difficulty}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Turning chain:{' '}
              <strong className="text-[#51443D]">
                {activeStitch.turningChain}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              UK term:{' '}
              <strong className="text-[#51443D]">
                {activeStitch.ukEquivalent}
              </strong>
            </span>
          </div>

          {/* Main 2-Column Tutorial Workspace */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Visual Column: Photo + Interactive Step Diagram */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-2.5">
                <StitchImage
                  src={activeStitch.imageUrl}
                  alt={activeStitch.imageAlt}
                  label={activeStitch.name}
                  abbreviation={activeStitch.abbreviation}
                  className="rounded-xl"
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  width={1200}
                  height={896}
                />
                <p className="mt-2.5 px-1 text-xs text-[#51443D]/75">
                  Finished look: {activeStitch.fabricFeel}
                </p>
              </div>

              <StitchAnatomyDiagram
                stitch={activeStitch}
                activeStepIndex={activeStepIndex}
                step={currentStep}
                onSelectStep={setActiveStepIndex}
              />
            </div>

            {/* Instruction Column */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <p className="text-base leading-relaxed text-[#51443D] sm:text-lg">
                  {activeStitch.description}
                </p>

                <p className="mt-3 text-sm text-[#51443D]/80">
                  <strong className="font-semibold text-[#51443D]">
                    Great for:
                  </strong>{' '}
                  {activeStitch.greatFor}
                </p>

                {/* Step-by-Step Instructions */}
                <div className="mt-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl text-[#51443D]">
                      Step-by-step instructions
                    </h3>
                    <span className="text-xs font-semibold text-[#51443D]/70">
                      Click any step to preview the hook &amp; loops
                    </span>
                  </div>

                  <ol className="mt-4 space-y-3">
                    {activeStitch.steps.map((step, index) => {
                      const isCurrent = index === activeStepIndex;
                      return (
                        <li key={step.title}>
                          <button
                            type="button"
                            onClick={() => setActiveStepIndex(index)}
                            className={`flex min-h-[44px] w-full items-start gap-3 sm:gap-4 rounded-2xl border p-3.5 sm:p-4 text-left transition-colors cursor-pointer ${
                              isCurrent
                                ? 'border-[#51443D]/35 bg-[#E8B7B2]/20'
                                : 'border-[#51443D]/10 bg-[#FFF9F2]/70 hover:bg-[#FFF9F2]'
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                                isCurrent
                                  ? 'bg-[#51443D] text-[#FFF9F2]'
                                  : 'bg-white text-[#51443D] border border-[#51443D]/20'
                              }`}
                            >
                              {index + 1}
                            </span>
                            <div>
                              <p className="text-sm font-bold text-[#51443D]">
                                {step.title}
                              </p>
                              <p className="mt-0.5 text-sm leading-relaxed text-[#51443D]/85">
                                {step.instruction}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                {/* Tips & Common Mistake */}
                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#51443D]/10 bg-[#B9C7B0]/20 p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#51443D]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Helpful Beginner Tips</span>
                    </div>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#51443D]/85">
                      {activeStitch.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[#51443D]/10 bg-[#DCD4EF]/30 p-4 sm:p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#51443D]">
                      <Lightbulb className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Watch Out For</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#51443D]/85">
                      {activeStitch.commonMistake}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* All Step-by-Step Arrow Pictures */}
          <div className="mt-10 rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-4 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl text-[#51443D]">
                  Visual Step-by-Step Guide
                </h3>
                <p className="mt-0.5 text-sm text-[#51443D]/75">
                  Follow the arrows in order to make a {activeStitch.name} ({activeStitch.abbreviation}).
                </p>
              </div>
              <p className="text-xs font-semibold text-[#51443D]/70">
                Tap any picture to focus it above
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activeStitch.steps.map((step, index) => {
                const isFocused = index === activeStepIndex;
                return (
                  <button
                    key={`visual-${step.title}`}
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    className={`flex flex-col overflow-hidden rounded-2xl border p-3.5 text-left transition-colors cursor-pointer ${
                      isFocused
                        ? 'border-[#51443D] bg-white'
                        : 'border-[#51443D]/10 bg-white/80 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#51443D]">
                      <span className="tabular-nums">Step {index + 1}</span>
                      <span className="truncate text-[#51443D]/70">
                        {step.title}
                      </span>
                    </div>

                    <div className="mt-2.5 w-full">
                      <StepDiagramArtwork
                        stitchName={activeStitch.name}
                        stepIndex={index}
                        step={step}
                      />
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#51443D]/85">
                      {step.actionHint}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Relative Stitch Height Comparison */}
          <div className="mt-8 rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-4 sm:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-display text-xl text-[#51443D]">
                How stitches compare in height
              </h3>
              <p className="text-xs text-[#51443D]/70">
                Taller stitches grow your project faster and feel airier.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {STITCHES.map((s) => {
                const isSelected = s.id === activeStitch.id;
                const heightPercent = Math.round((s.relativeHeight / 5) * 100);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSelectStitch(s.id)}
                    className={`flex flex-col justify-end rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#51443D] bg-white'
                        : 'border-[#51443D]/10 bg-white/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex h-16 items-end">
                      <div
                        className={`w-full rounded-lg transition-all ${
                          isSelected ? 'bg-[#E8B7B2]' : 'bg-[#DCD4EF]/75'
                        }`}
                        style={{ height: `${Math.max(22, heightPercent)}%` }}
                      />
                    </div>
                    <p className="mt-2.5 font-mono text-xs font-bold text-[#51443D]">
                      {s.abbreviation}
                    </p>
                    <p className="text-xs text-[#51443D]/75 truncate">
                      {s.shortName}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Previous / Next Stitch Navigation */}
          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#51443D]/10 pt-6 sm:flex-row sm:items-center">
            {prevStitch ? (
              <a
                href={`/learn/${prevStitch.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenStitchTutorial(prevStitch.id);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#51443D]/20 bg-[#FFF9F2] px-4 py-2.5 text-sm font-semibold text-[#51443D] transition-colors hover:bg-[#F3E9DF]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Previous: {prevStitch.name} ({prevStitch.abbreviation})
                </span>
              </a>
            ) : (
              <div />
            )}

            {nextStitch ? (
              <a
                href={`/learn/${nextStitch.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenStitchTutorial(nextStitch.id);
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#51443D] px-5 py-2.5 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
              >
                <span>
                  Next: {nextStitch.name} ({nextStitch.abbreviation})
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ) : (
              <a
                href="#abbreviations"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('abbreviations');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#51443D] px-5 py-2.5 text-sm font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E]"
              >
                <span>Explore Abbreviations Cheat Sheet</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* US vs UK Terminology Accuracy Note */}
      <section
        id="us-uk-terms"
        className="mx-auto mt-12 max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#51443D]/10 bg-[#DCD4EF]/35 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl text-[#51443D] sm:text-3xl">
                A quick note on US vs. UK crochet terms
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#51443D]/85 sm:text-base">
                Loop &amp; Learn uses <strong>US crochet terminology</strong>{' '}
                throughout every tutorial. Always check which system a pattern
                uses before starting—UK patterns use the same words for
                slightly taller stitches! For example, a US single crochet is
                called a UK double crochet.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#51443D]/10 bg-white lg:col-span-7">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#51443D]/10 bg-[#FFF9F2] text-xs font-bold text-[#51443D]">
                  <tr>
                    <th scope="col" className="px-3.5 py-3 sm:px-4">
                      US Term (used here)
                    </th>
                    <th scope="col" className="px-3.5 py-3 sm:px-4">
                      UK Equivalent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#51443D]/10">
                  {US_UK_TERMS.map((row) => (
                    <tr key={row.us}>
                      <td className="px-3.5 py-2.5 sm:px-4 font-semibold text-[#51443D]">
                        {row.us}
                      </td>
                      <td className="px-3.5 py-2.5 sm:px-4 text-[#51443D]/80">
                        {row.uk}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Crochet Abbreviations Cheat Sheet */}
      <section
        id="abbreviations"
        className="mx-auto mt-14 sm:mt-16 max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-[#51443D]/12 bg-white p-4 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl text-[#51443D] sm:text-4xl">
                Crochet Abbreviations Cheat Sheet
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#51443D]/80">
                Reading a crochet pattern? Here&apos;s a quick guide to the
                abbreviations you&apos;ll see most often.
              </p>
            </div>

            {/* Search & Category Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#51443D]/55"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="Search abbr. or stitch..."
                  aria-label="Search crochet abbreviations"
                  className="min-h-[44px] w-full rounded-xl border border-[#51443D]/20 bg-[#FFF9F2] pl-10 pr-4 text-base sm:text-sm text-[#51443D] placeholder:text-[#51443D]/55 sm:w-56"
                />
              </div>

              <div
                role="group"
                aria-label="Filter abbreviations by category"
                className="flex flex-wrap gap-1 rounded-xl border border-[#51443D]/10 bg-[#FFF9F2] p-1"
              >
                {(['All', 'Basic Stitch', 'Pattern Term', 'Action'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGlossaryCategory(cat)}
                      className={`min-h-[44px] flex-1 sm:flex-initial rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        glossaryCategory === cat
                          ? 'bg-[#51443D] text-[#FFF9F2]'
                          : 'text-[#51443D]/80 hover:text-[#51443D]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Responsive Table (Desktop) & Clean List (Mobile) */}
          {filteredAbbreviations.length > 0 ? (
            <>
              <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-[#51443D]/10 sm:block">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#51443D]/10 bg-[#FFF9F2] text-xs font-bold text-[#51443D]">
                    <tr>
                      <th scope="col" className="w-28 px-5 py-3.5">
                        Abbreviation
                      </th>
                      <th scope="col" className="w-52 px-5 py-3.5">
                        Full Name
                      </th>
                      <th scope="col" className="w-36 px-5 py-3.5">
                        Type
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        What It Means
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#51443D]/10 bg-white">
                    {filteredAbbreviations.map((entry) => (
                      <tr
                        key={entry.abbr}
                        className="transition-colors hover:bg-[#FFF9F2]/65"
                      >
                        <td className="px-5 py-3.5 font-mono text-sm font-bold text-[#51443D]">
                          {entry.abbr}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[#51443D]">
                          {entry.fullName}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-semibold text-[#51443D]/70">
                          {entry.category}
                        </td>
                        <td className="px-5 py-3.5 text-[#51443D]/85">
                          {entry.meaning}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:hidden">
                {filteredAbbreviations.map((entry) => (
                  <div
                    key={entry.abbr}
                    className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-base font-bold text-[#51443D]">
                        {entry.abbr}
                      </span>
                      <span className="text-xs font-semibold text-[#51443D]/65">
                        {entry.category}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-xl text-[#51443D]">
                      {entry.fullName}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#51443D]/80">
                      {entry.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-8 text-center">
              <p className="font-display text-xl text-[#51443D]">
                No matching abbreviations found
              </p>
              <p className="mt-1 text-sm text-[#51443D]/75">
                Try searching for &ldquo;sc&rdquo;, &ldquo;chain&rdquo;, or
                clearing your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setGlossaryQuery('');
                  setGlossaryCategory('All');
                }}
                className="mt-4 min-h-[44px] rounded-xl bg-[#51443D] px-5 py-2.5 text-sm font-semibold text-[#FFF9F2] cursor-pointer"
              >
                Show All Abbreviations
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
