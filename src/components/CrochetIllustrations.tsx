import { StitchItem, StitchStep } from '../data/crochetData';
import { StitchImage } from './StitchImage';

export function HeroCrochetComposition() {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-[#51443D]/10 bg-[#F7EFE7] p-4 sm:p-5">
      <div className="w-full overflow-hidden rounded-2xl bg-white p-2">
        <StitchImage
          src="/src/assets/images/hero_crochet_studio_1797388868871.jpg"
          alt="Pastel dusty pink, sage green, and lavender cotton yarn balls arranged beside wooden crochet hooks and a cream handmade crochet coaster on warm linen."
          label="Loop & Learn Crochet Studio"
          aspectClass="aspect-[4/3]"
          className="rounded-xl"
        />
      </div>
    </div>
  );
}

export function IntroCrochetIllustration() {
  return (
    <div className="flex items-center justify-center rounded-3xl border border-[#51443D]/10 bg-white p-6 sm:p-8">
      <svg
        viewBox="0 0 420 300"
        className="h-auto w-full max-w-[380px]"
        fill="none"
        role="img"
        aria-label="Illustration of a ball of dusty pink yarn, a wooden crochet hook, and soft loops forming handmade crochet rows"
      >
        {/* Soft background halo */}
        <rect x="20" y="20" width="380" height="260" rx="28" fill="#FFF9F2" />

        {/* Yarn ball */}
        <circle cx="115" cy="182" r="56" fill="#E8B7B2" />
        <path
          d="M72 158 C 102 140, 146 146, 166 172"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d="M64 184 C 98 164, 144 176, 168 202"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d="M78 216 C 108 196, 138 204, 152 224"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d="M95 130 C 122 152, 130 198, 114 236"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.22"
          strokeLinecap="round"
        />

        {/* Flowing working yarn strand */}
        <path
          d="M168 168 C 206 168, 210 118, 248 118"
          stroke="#E8B7B2"
          strokeWidth="5"
          strokeLinecap="round"
        />

        {/* Crochet swatch rows in sage green and lavender */}
        <g transform="translate(216, 132)">
          <rect x="0" y="0" width="144" height="96" rx="14" fill="#B9C7B0" fillOpacity="0.45" stroke="#51443D" strokeOpacity="0.16" strokeWidth="1.5" />
          {/* Row 1 loops */}
          <path
            d="M16 28 Q26 14 36 28 T56 28 T76 28 T96 28 T116 28 T130 28"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          {/* Row 2 loops */}
          <path
            d="M16 52 Q26 38 36 52 T56 52 T76 52 T96 52 T116 52 T130 52"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          {/* Row 3 loops */}
          <path
            d="M16 76 Q26 62 36 76 T56 76 T76 76 T96 76 T116 76 T130 76"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </g>

        {/* Wooden crochet hook angled gracefully */}
        <g transform="translate(232, 48) rotate(24)">
          <rect x="0" y="14" width="154" height="11" rx="5.5" fill="#D5AE84" stroke="#51443D" strokeWidth="1.5" />
          <path
            d="M0 19.5 C -8 19.5, -10 9, -2 9 C 2 9, 3 14, 7 14"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Active yarn loop on hook */}
          <ellipse cx="18" cy="19.5" rx="6" ry="11" stroke="#E8B7B2" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

export function AboutCrochetIllustration() {
  return (
    <div className="flex items-center justify-center rounded-3xl border border-[#51443D]/10 bg-white p-6 sm:p-8">
      <svg
        viewBox="0 0 420 320"
        className="h-auto w-full max-w-[380px]"
        fill="none"
        role="img"
        aria-label="Illustration of three pastel yarn balls in sage green, lavender, and dusty pink beside a beechwood crochet hook and handmade swatch"
      >
        <rect x="16" y="16" width="388" height="288" rx="28" fill="#FFF9F2" />

        {/* Back lavender yarn cake */}
        <circle cx="144" cy="144" r="54" fill="#DCD4EF" />
        <path d="M104 126 C 134 112, 166 118, 188 138" stroke="#51443D" strokeOpacity="0.24" strokeWidth="2" strokeLinecap="round" />
        <path d="M98 152 C 132 138, 168 148, 188 168" stroke="#51443D" strokeOpacity="0.24" strokeWidth="2" strokeLinecap="round" />

        {/* Right sage green yarn cake */}
        <circle cx="272" cy="154" r="50" fill="#B9C7B0" />
        <path d="M234 136 C 262 122, 294 128, 314 148" stroke="#51443D" strokeOpacity="0.24" strokeWidth="2" strokeLinecap="round" />
        <path d="M230 164 C 262 152, 294 160, 310 178" stroke="#51443D" strokeOpacity="0.24" strokeWidth="2" strokeLinecap="round" />

        {/* Front dusty pink yarn cake */}
        <circle cx="206" cy="204" r="58" fill="#E8B7B2" />
        <path d="M160 184 C 194 166, 232 174, 254 198" stroke="#51443D" strokeOpacity="0.26" strokeWidth="2" strokeLinecap="round" />
        <path d="M156 212 C 192 194, 234 202, 252 226" stroke="#51443D" strokeOpacity="0.26" strokeWidth="2" strokeLinecap="round" />
        <path d="M188 150 C 214 176, 222 220, 204 256" stroke="#51443D" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />

        {/* Wooden crochet hook resting diagonally */}
        <g transform="translate(88, 224) rotate(-28)">
          <rect x="0" y="0" width="236" height="12" rx="6" fill="#D5AE84" stroke="#51443D" strokeWidth="1.5" />
          <path d="M0 6 C -9 6, -11 -4, -3 -4 C 1 -4, 3 0, 7 0" fill="#D5AE84" stroke="#51443D" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Trailing gentle yarn loop */}
        <path
          d="M258 228 C 304 246, 336 226, 356 244"
          stroke="#E8B7B2"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface StitchAnatomyDiagramProps {
  stitch: StitchItem;
  activeStepIndex: number;
  step: StitchStep;
}

export function StitchAnatomyDiagram({
  stitch,
  activeStepIndex,
  step,
}: StitchAnatomyDiagramProps) {
  const loops = Math.max(1, Math.min(4, step.loopsOnHook));
  const yarnOvers = Math.max(0, Math.min(2, step.yarnOverCount));

  return (
    <div className="rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#51443D]/75">
        <span>
          Visual Guide · Step {activeStepIndex + 1} of {stitch.steps.length}
        </span>
        <span className="tabular-nums text-[#51443D]">
          Loops on hook: {step.loopsOnHook}
          {yarnOvers > 0 ? ` + ${yarnOvers} yarn over` : ''}
        </span>
      </div>

      <svg
        viewBox="0 0 440 200"
        className="mt-3 h-auto w-full"
        fill="none"
        role="img"
        aria-label={`Diagram for ${stitch.name}, step ${activeStepIndex + 1}: ${step.actionHint}`}
      >
        {/* Soft linen backdrop */}
        <rect x="4" y="4" width="432" height="192" rx="14" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.08" />

        {/* Existing stitches / foundation row along the bottom */}
        <g transform="translate(40, 146)">
          {[0, 1, 2, 3, 4, 5].map((idx) => {
            const isTarget = idx === 3 && step.hookInserted;
            return (
              <g key={idx} transform={`translate(${idx * 58}, 0)`}>
                <path
                  d="M0 16 C 10 -4, 38 -4, 48 16"
                  stroke={isTarget ? '#C47E78' : '#B9C7B0'}
                  strokeWidth={isTarget ? '4.5' : '4'}
                  strokeLinecap="round"
                />
                <path
                  d="M6 22 C 16 10, 32 10, 42 22"
                  stroke="#51443D"
                  strokeOpacity="0.2"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* Crochet hook shaft */}
        <g transform={step.hookInserted ? 'translate(115, 76) rotate(16)' : 'translate(108, 66) rotate(4)'}>
          {/* Hook handle & shaft */}
          <rect
            x="24"
            y="10"
            width="244"
            height="14"
            rx="7"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.6"
          />
          {/* Hook head / throat */}
          <path
            d="M24 10 L10 10 C 0 10, -2 24, 10 24 C 15 24, 18 19, 24 24"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Active loops sitting on the hook */}
          {Array.from({ length: loops }).map((_, i) => {
            const xPos = 54 + i * 28;
            return (
              <g key={`loop-${i}`}>
                <ellipse
                  cx={xPos}
                  cy="17"
                  rx="7.5"
                  ry="16"
                  stroke="#E8B7B2"
                  strokeWidth="5"
                />
                <ellipse
                  cx={xPos}
                  cy="17"
                  rx="7.5"
                  ry="16"
                  stroke="#51443D"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          {/* Yarn-over wraps near the hook head */}
          {Array.from({ length: yarnOvers }).map((_, i) => {
            const xPos = 30 + i * 14;
            return (
              <path
                key={`yo-${i}`}
                d={`M${xPos - 4} 28 C ${xPos - 4} -2, ${xPos + 8} -2, ${xPos + 8} 28`}
                stroke="#8D7BA8"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {/* Working yarn tail leading right */}
        <path
          d="M368 86 C 392 92, 404 114, 418 122"
          stroke={yarnOvers > 0 ? '#8D7BA8' : '#E8B7B2'}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <p className="mt-3 text-sm font-medium text-[#51443D]">
        {step.actionHint}
      </p>
    </div>
  );
}
