import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useId } from 'react';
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
        <rect x="20" y="20" width="380" height="260" rx="28" fill="#FFF9F2" />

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

        <path
          d="M168 168 C 206 168, 210 118, 248 118"
          stroke="#E8B7B2"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <g transform="translate(216, 132)">
          <rect
            x="0"
            y="0"
            width="144"
            height="96"
            rx="14"
            fill="#B9C7B0"
            fillOpacity="0.45"
            stroke="#51443D"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M16 28 Q26 14 36 28 T56 28 T76 28 T96 28 T116 28 T130 28"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M16 52 Q26 38 36 52 T56 52 T76 52 T96 52 T116 52 T130 52"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
          <path
            d="M16 76 Q26 62 36 76 T56 76 T76 76 T96 76 T116 76 T130 76"
            stroke="#51443D"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </g>

        <g transform="translate(232, 48) rotate(24)">
          <rect
            x="0"
            y="14"
            width="154"
            height="11"
            rx="5.5"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.5"
          />
          <path
            d="M0 19.5 C -8 19.5, -10 9, -2 9 C 2 9, 3 14, 7 14"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="18"
            cy="19.5"
            rx="6"
            ry="11"
            stroke="#E8B7B2"
            strokeWidth="4"
          />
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

        <circle cx="144" cy="144" r="54" fill="#DCD4EF" />
        <path
          d="M104 126 C 134 112, 166 118, 188 138"
          stroke="#51443D"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M98 152 C 132 138, 168 148, 188 168"
          stroke="#51443D"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle cx="272" cy="154" r="50" fill="#B9C7B0" />
        <path
          d="M234 136 C 262 122, 294 128, 314 148"
          stroke="#51443D"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M230 164 C 262 152, 294 160, 310 178"
          stroke="#51443D"
          strokeOpacity="0.24"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle cx="206" cy="204" r="58" fill="#E8B7B2" />
        <path
          d="M160 184 C 194 166, 232 174, 254 198"
          stroke="#51443D"
          strokeOpacity="0.26"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M156 212 C 192 194, 234 202, 252 226"
          stroke="#51443D"
          strokeOpacity="0.26"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M188 150 C 214 176, 222 220, 204 256"
          stroke="#51443D"
          strokeOpacity="0.2"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <g transform="translate(88, 224) rotate(-28)">
          <rect
            x="0"
            y="0"
            width="236"
            height="12"
            rx="6"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.5"
          />
          <path
            d="M0 6 C -9 6, -11 -4, -3 -4 C 1 -4, 3 0, 7 0"
            fill="#D5AE84"
            stroke="#51443D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>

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

interface StepDiagramArtworkProps {
  stitchName: string;
  stepIndex: number;
  step: StitchStep;
}

export function StepDiagramArtwork({
  stitchName,
  stepIndex,
  step,
}: StepDiagramArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const arrowBrownId = `arrow-brown-${uid}`;
  const arrowRoseId = `arrow-rose-${uid}`;
  const arrowPlumId = `arrow-plum-${uid}`;

  const renderHook = (x: number, y: number, angle = 0, width = 260) => (
    <g transform={`translate(${x}, ${y}) rotate(${angle})`}>
      <rect
        x="24"
        y="0"
        width={width}
        height="16"
        rx="8"
        fill="#DEC09A"
        stroke="#51443D"
        strokeWidth="1.8"
      />
      <path
        d="M24 0 L10 0 C -2 0, -4 16, 10 16 C 16 16, 19 10, 24 16"
        fill="#DEC09A"
        stroke="#51443D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
  );

  const renderLoop = (
    cx: number,
    cy: number,
    color = '#D98E88',
    label?: string
  ) => (
    <g key={`${cx}-${cy}-${label ?? ''}`}>
      <ellipse
        cx={cx}
        cy={cy}
        rx="8.5"
        ry="21"
        stroke={color}
        strokeWidth="5.5"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx="8.5"
        ry="21"
        stroke="#51443D"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      {label && (
        <g transform={`translate(${cx}, ${cy - 30})`}>
          <circle cx="0" cy="0" r="8.5" fill="#51443D" />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            fill="#FFF9F2"
            fontSize="10"
            fontWeight="700"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );

  const renderScene = () => {
    switch (step.diagramKind) {
      case 'slip-knot':
        return (
          <>
            {renderHook(110, 96, 0, 240)}
            {/* Pretzel slip knot loop forming on hook */}
            <path
              d="M78 158 C 122 158, 150 132, 162 104 C 170 80, 146 76, 142 104 C 138 134, 166 160, 214 166"
              stroke="#D98E88"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <circle cx="152" cy="126" r="6" fill="#51443D" fillOpacity="0.18" />

            {/* Pull arrows on both ends */}
            <path
              d="M116 174 L68 174"
              stroke="#A64B46"
              strokeWidth="3"
              strokeLinecap="round"
              markerEnd={`url(#${arrowRoseId})`}
            />
            <text x="68" y="194" fill="#51443D" fontSize="11.5" fontWeight="700">
              1. Hold short tail
            </text>

            <path
              d="M196 178 L256 178"
              stroke="#51443D"
              strokeWidth="3"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />
            <text x="196" y="198" fill="#51443D" fontSize="11.5" fontWeight="700">
              2. Pull yarn to snug loop
            </text>

            <text
              x="152"
              y="56"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              1 loop resting on hook
            </text>
          </>
        );

      case 'yarn-over':
      case 'yarn-over-twice': {
        const isTwice = step.diagramKind === 'yarn-over-twice';
        const baseLoops = step.loopsOnHook;
        return (
          <>
            {renderHook(106, 98, 0, 265)}

            {/* Existing active loops sitting on shaft */}
            {Array.from({ length: baseLoops }).map((_, i) =>
              renderLoop(210 + i * 32, 106, '#B9C7B0', String(i + 1))
            )}

            {/* Working yarn coming up and wrapping over */}
            <path
              d="M174 176 C 174 134, 152 134, 148 106 C 145 78, 170 76, 170 106 C 170 128, 178 144, 194 148"
              stroke="#A64B46"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {isTwice && (
              <path
                d="M150 176 C 146 134, 128 134, 126 106 C 123 78, 146 76, 146 106"
                stroke="#8D7BA8"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}

            {/* Curved directional wrap arrow */}
            <path
              d={
                isTwice
                  ? 'M184 62 C 166 40, 126 42, 120 74'
                  : 'M186 64 C 170 42, 148 44, 142 74'
              }
              stroke="#6E5A94"
              strokeWidth="3"
              strokeLinecap="round"
              markerEnd={`url(#${arrowPlumId})`}
            />

            <text
              x="160"
              y="34"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              {isTwice
                ? 'Wrap yarn OVER hook TWICE (back to front)'
                : 'Wrap yarn OVER hook (back to front)'}
            </text>
            <text
              x="255"
              y="176"
              textAnchor="middle"
              fill="#51443D"
              fontSize="11.5"
              fontWeight="600"
            >
              Working yarn
            </text>
          </>
        );
      }

      case 'insert-hook': {
        const wraps = step.yarnOverCount;
        return (
          <>
            {/* Row of 3 stitches below showing clear V-top loops */}
            {[0, 1, 2].map((idx) => {
              const x0 = 78 + idx * 102;
              const isTarget = idx === 1;
              return (
                <g key={idx} transform={`translate(${x0}, 152)`}>
                  {/* Stitch post */}
                  <rect
                    x="14"
                    y="16"
                    width="58"
                    height="36"
                    rx="10"
                    fill={isTarget ? '#E8B7B2' : '#DCD4EF'}
                    fillOpacity={isTarget ? 0.45 : 0.45}
                    stroke="#51443D"
                    strokeOpacity="0.2"
                  />
                  {/* Top V loops */}
                  <path
                    d="M8 14 C 24 0, 62 0, 78 14"
                    stroke={isTarget ? '#A64B46' : '#7E726A'}
                    strokeWidth={isTarget ? '5' : '4'}
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 20 C 30 10, 56 10, 70 20"
                    stroke={isTarget ? '#A64B46' : '#7E726A'}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            {/* Hook angled down into the middle stitch V */}
            <g transform="translate(194, 48) rotate(24)">
              <rect
                x="24"
                y="0"
                width="210"
                height="15"
                rx="7.5"
                fill="#DEC09A"
                stroke="#51443D"
                strokeWidth="1.8"
              />
              <path
                d="M24 0 L10 0 C -2 0, -4 15, 10 15 C 16 15, 19 9, 24 15"
                fill="#DEC09A"
                stroke="#51443D"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Active loop + yarn over wraps on hook */}
              <ellipse
                cx="96"
                cy="7.5"
                rx="7.5"
                ry="18"
                stroke="#B9C7B0"
                strokeWidth="5"
              />
              {Array.from({ length: wraps }).map((_, i) => (
                <path
                  key={i}
                  d={`M${62 - i * 18} 24 C ${62 - i * 18} -8, ${72 - i * 18} -8, ${72 - i * 18} 24`}
                  stroke="#8D7BA8"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              ))}
            </g>

            {/* Bold Insert Arrow pointing under the top V */}
            <path
              d="M276 38 L224 118"
              stroke="#51443D"
              strokeWidth="3.2"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />

            <text
              x="120"
              y="42"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Slide hook under both top loops
            </text>
            <text
              x="222"
              y="224"
              textAnchor="middle"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              Target stitch (top V)
            </text>
          </>
        );
      }

      case 'pull-up-loop': {
        const loops = step.loopsOnHook;
        return (
          <>
            {/* Stitch row below */}
            {[0, 1, 2].map((idx) => {
              const x0 = 78 + idx * 102;
              const isTarget = idx === 1;
              return (
                <g key={idx} transform={`translate(${x0}, 162)`}>
                  <rect
                    x="14"
                    y="14"
                    width="58"
                    height="30"
                    rx="9"
                    fill={isTarget ? '#E8B7B2' : '#DCD4EF'}
                    fillOpacity="0.45"
                  />
                  <path
                    d="M8 12 C 24 -2, 62 -2, 78 12"
                    stroke={isTarget ? '#A64B46' : '#7E726A'}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            {renderHook(92, 86, 0, 275)}

            {/* Existing loops on hook */}
            {Array.from({ length: loops }).map((_, i) =>
              renderLoop(
                148 + i * 32,
                94,
                i === 0 ? '#A64B46' : '#B9C7B0',
                String(i + 1)
              )
            )}

            {/* Strand pulled up from the target stitch */}
            <path
              d="M214 176 C 186 154, 154 140, 148 115"
              stroke="#A64B46"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeDasharray="6 4"
            />
            <path
              d="M244 176 C 236 146, 200 132, 168 120"
              stroke="#A64B46"
              strokeWidth="3.2"
              strokeLinecap="round"
              markerEnd={`url(#${arrowRoseId})`}
            />

            <text
              x="230"
              y="36"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Pull 1 loop up — now {loops} loops sit on hook
            </text>
            <text
              x="312"
              y="148"
              textAnchor="middle"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              Pull yarn back up!
            </text>
          </>
        );
      }

      case 'pull-through-1':
        return (
          <>
            {renderHook(96, 86, 0, 270)}
            {/* Previous loop opening up */}
            {renderLoop(178, 94, '#B9C7B0', '1')}
            {/* New pulled-through yarn strand */}
            <path
              d="M114 96 C 136 96, 152 134, 178 134 C 204 134, 214 114, 240 120"
              stroke="#A64B46"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Bold leftward Pull-Through Arrow */}
            <path
              d="M206 52 L118 52"
              stroke="#51443D"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />
            <text
              x="162"
              y="36"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Pull wrapped yarn through loop 1
            </text>
            <text
              x="182"
              y="168"
              textAnchor="middle"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              New chain V-loop forms!
            </text>
          </>
        );

      case 'repeat-chain':
        return (
          <>
            {/* 4 connected chain V-loops growing left */}
            {[0, 1, 2, 3].map((idx) => (
              <g key={idx} transform={`translate(${70 + idx * 54}, 124)`}>
                <path
                  d="M0 10 C 12 -6, 36 -6, 48 10 C 36 24, 12 24, 0 10 Z"
                  stroke="#D98E88"
                  strokeWidth="4.5"
                  fill="#E8B7B2"
                  fillOpacity="0.22"
                />
              </g>
            ))}

            {renderHook(250, 96, -12, 130)}
            {renderLoop(294, 96, '#D98E88', '1')}

            {/* Repeat cycle curved arrow */}
            <path
              d="M148 70 C 188 42, 248 42, 286 68"
              stroke="#51443D"
              strokeWidth="3"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />
            <text
              x="218"
              y="36"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Repeat: Yarn over &rarr; Pull through
            </text>
            <text
              x="180"
              y="182"
              textAnchor="middle"
              fill="#51443D"
              fontSize="11.5"
              fontWeight="600"
            >
              Keep each V-loop loose and even
            </text>
          </>
        );

      case 'pull-through-slst':
        return (
          <>
            {/* Base stitch below */}
            <g transform="translate(152, 152)">
              <rect
                x="14"
                y="14"
                width="74"
                height="34"
                rx="10"
                fill="#B9C7B0"
                fillOpacity="0.35"
              />
              <path
                d="M10 12 C 30 -2, 72 -2, 92 12"
                stroke="#51443D"
                strokeOpacity="0.45"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>

            {renderHook(96, 86, 0, 265)}
            {renderLoop(206, 94, '#D98E88', '1')}

            {/* Continuous arrow from stitch through the hook loop */}
            <path
              d="M230 162 C 234 114, 214 54, 126 54"
              stroke="#A64B46"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${arrowRoseId})`}
            />
            <text
              x="208"
              y="34"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              1 smooth pull through stitch AND hook loop
            </text>
            <text
              x="286"
              y="168"
              textAnchor="start"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              Stays flat!
            </text>
          </>
        );

      case 'pull-through-partial': {
        const total = step.loopsOnHook;
        const remaining = total - 2;
        return (
          <>
            {renderHook(82, 92, 0, 290)}

            {/* Front 2 loops being closed */}
            {renderLoop(148, 100, '#A64B46', '1')}
            {renderLoop(182, 100, '#A64B46', '2')}

            {/* Remaining loops staying safe on hook */}
            {Array.from({ length: remaining }).map((_, i) =>
              renderLoop(238 + i * 32, 100, '#8FA885', String(i + 3))
            )}

            {/* Bracket under first 2 loops */}
            <path
              d="M136 134 L136 142 L194 142 L194 134"
              stroke="#A64B46"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <text
              x="165"
              y="162"
              textAnchor="middle"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              Pull through these 2
            </text>

            {/* Bracket under remaining loops */}
            <path
              d={`M226 134 L226 142 L${250 + (remaining - 1) * 32} 142 L${250 + (remaining - 1) * 32} 134`}
              stroke="#51443D"
              strokeOpacity="0.6"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x={238 + ((remaining - 1) * 32) / 2}
              y="162"
              textAnchor="middle"
              fill="#51443D"
              fontSize="11.5"
              fontWeight="600"
            >
              Keep {remaining} on hook
            </text>

            {/* Bold pull arrow across first 2 loops */}
            <path
              d="M196 52 L116 52"
              stroke="#51443D"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />
            <text
              x="210"
              y="34"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Pull wrapped yarn through FIRST 2 loops only
            </text>
          </>
        );
      }

      case 'pull-through-all':
      default: {
        const total = step.loopsOnHook;
        const startX = 148;
        const endX = startX + (total - 1) * 34;
        return (
          <>
            {renderHook(86, 92, 0, 285)}

            {Array.from({ length: total }).map((_, i) =>
              renderLoop(startX + i * 34, 100, '#A64B46', String(i + 1))
            )}

            {/* Bracket highlighting all loops */}
            <path
              d={`M${startX - 12} 134 L${startX - 12} 142 L${endX + 12} 142 L${endX + 12} 134`}
              stroke="#A64B46"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <text
              x={(startX + endX) / 2}
              y="164"
              textAnchor="middle"
              fill="#A64B46"
              fontSize="11.5"
              fontWeight="700"
            >
              All {total} loops close together
            </text>

            {/* Bold pull-through arrow spanning all loops */}
            <path
              d={`M${endX + 14} 52 L112 52`}
              stroke="#51443D"
              strokeWidth="3.4"
              strokeLinecap="round"
              markerEnd={`url(#${arrowBrownId})`}
            />
            <text
              x="220"
              y="34"
              textAnchor="middle"
              fill="#51443D"
              fontSize="12"
              fontWeight="700"
            >
              Pull yarn straight through ALL {total} loops
            </text>
            <text
              x="315"
              y="164"
              textAnchor="start"
              fill="#51443D"
              fontSize="11.5"
              fontWeight="700"
            >
              1 loop left!
            </text>
          </>
        );
      }
    }
  };

  return (
    <svg
      viewBox="0 0 440 218"
      className="h-auto w-full"
      fill="none"
      role="img"
      aria-label={`Illustrated step diagram for ${stitchName}, step ${stepIndex + 1}: ${step.actionHint}`}
    >
      <defs>
        <marker
          id={arrowBrownId}
          viewBox="0 0 10 10"
          refX="7.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#51443D" />
        </marker>
        <marker
          id={arrowRoseId}
          viewBox="0 0 10 10"
          refX="7.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#A64B46" />
        </marker>
        <marker
          id={arrowPlumId}
          viewBox="0 0 10 10"
          refX="7.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#6E5A94" />
        </marker>
      </defs>

      <rect
        x="2"
        y="2"
        width="436"
        height="214"
        rx="14"
        fill="#FFFFFF"
        stroke="#51443D"
        strokeOpacity="0.1"
      />
      {renderScene()}
    </svg>
  );
}

interface StitchAnatomyDiagramProps {
  stitch: StitchItem;
  activeStepIndex: number;
  step: StitchStep;
  onSelectStep: (index: number) => void;
}

export function StitchAnatomyDiagram({
  stitch,
  activeStepIndex,
  step,
  onSelectStep,
}: StitchAnatomyDiagramProps) {
  const canPrev = activeStepIndex > 0;
  const canNext = activeStepIndex < stitch.steps.length - 1;

  return (
    <div className="rounded-2xl border border-[#51443D]/12 bg-[#FFF9F2] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#51443D]/75">
        <span>
          Step {activeStepIndex + 1} of {stitch.steps.length}:{' '}
          <strong className="text-[#51443D]">{step.title}</strong>
        </span>
        <span className="tabular-nums text-[#51443D]">
          Loops on hook: {step.loopsOnHook}
          {step.yarnOverCount > 0 ? ` + ${step.yarnOverCount} wrap` : ''}
        </span>
      </div>

      <div className="mt-3">
        <StepDiagramArtwork
          stitchName={stitch.name}
          stepIndex={activeStepIndex}
          step={step}
        />
      </div>

      <p className="mt-3 text-sm font-semibold leading-snug text-[#51443D]">
        {step.actionHint}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#51443D]/10 pt-3 text-xs text-[#51443D]/75">
        <span>Arrows show hook &amp; yarn direction</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canPrev}
            onClick={() => onSelectStep(activeStepIndex - 1)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#51443D]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#51443D] transition-colors hover:bg-[#F3E9DF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev Step</span>
          </button>
          <button
            type="button"
            disabled={!canNext}
            onClick={() => onSelectStep(activeStepIndex + 1)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#51443D] px-2.5 py-1 text-xs font-semibold text-[#FFF9F2] transition-colors hover:bg-[#3F342E] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Next Step</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
