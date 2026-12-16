import { ArrowRight } from 'lucide-react';
import { StitchSummaryItem } from '../data/stitchSummaries';
import { StitchImage } from './StitchImage';

interface StitchCardProps {
  stitch: StitchSummaryItem;
  actionLabel?: string;
  showDifficulty?: boolean;
  href?: string;
  priority?: boolean;
  onSelect: (stitchId: StitchSummaryItem['id']) => void;
}

export function StitchCard({
  stitch,
  actionLabel = 'Learn More',
  showDifficulty = false,
  href,
  priority = false,
  onSelect,
}: StitchCardProps) {
  const cardSizes =
    '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#51443D]/10 bg-white transition-transform duration-200 ease-out hover:-translate-y-1">
      <div className="p-3 pb-0">
        {href ? (
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onSelect(stitch.id);
            }}
            aria-label={`View ${stitch.name} tutorial`}
            className="block"
          >
            <StitchImage
              src={stitch.imageUrl}
              alt={stitch.imageAlt}
              label={stitch.name}
              abbreviation={stitch.abbreviation}
              className="rounded-xl"
              priority={priority}
              sizes={cardSizes}
              width={1200}
              height={896}
            />
          </a>
        ) : (
          <StitchImage
            src={stitch.imageUrl}
            alt={stitch.imageAlt}
            label={stitch.name}
            abbreviation={stitch.abbreviation}
            className="rounded-xl"
            priority={priority}
            sizes={cardSizes}
            width={1200}
            height={896}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#51443D]/70">
            <span className="font-mono tracking-tight text-[#51443D]">
              {stitch.abbreviation}
            </span>
            {showDifficulty && (
              <>
                <span aria-hidden="true">·</span>
                <span>{stitch.difficulty}</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-2xl leading-snug text-[#51443D]">
            {href ? (
              <a
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(stitch.id);
                }}
                className="transition-colors hover:text-[#7A5450]"
              >
                {stitch.name}
              </a>
            ) : (
              stitch.name
            )}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#51443D]/80">
            {stitch.oneLineSummary}
          </p>
        </div>

        <div className="mt-5 pt-2 border-t border-[#51443D]/8">
          {href ? (
            <a
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onSelect(stitch.id);
              }}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-between sm:justify-start gap-2 text-sm font-bold text-[#51443D] transition-colors hover:text-[#7A5450] active:opacity-75 whitespace-nowrap shrink-0"
            >
              <span>{actionLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onSelect(stitch.id)}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-between sm:justify-start gap-2 text-sm font-bold text-[#51443D] transition-colors hover:text-[#7A5450] active:opacity-75 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{actionLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
