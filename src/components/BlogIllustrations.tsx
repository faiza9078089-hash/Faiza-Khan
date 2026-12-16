import { useId } from 'react';
import { BlogVisualKey } from '../data/blogData';

interface BlogArticleVisualProps {
  visualKey: BlogVisualKey;
  caption: string;
}

export function BlogArticleVisual({
  visualKey,
  caption,
}: BlogArticleVisualProps) {
  const uid = useId().replace(/:/g, '');
  const arrowId = `blog-arrow-${uid}`;

  const renderDiagram = () => {
    switch (visualKey) {
      case 'hook-and-grip':
        return (
          <svg
            viewBox="0 0 640 250"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Diagram showing the parts of a crochet hook and the difference between pencil grip and knife grip"
          >
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="7.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#51443D" />
              </marker>
            </defs>
            <rect x="4" y="4" width="632" height="242" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />

            {/* Top: Hook parts diagram */}
            <text x="32" y="34" fill="#51443D" fontSize="13" fontWeight="700">
              Anatomy of a Crochet Hook
            </text>
            <g transform="translate(88, 66)">
              <rect x="34" y="0" width="440" height="20" rx="10" fill="#DEC09A" stroke="#51443D" strokeWidth="1.8" />
              <path
                d="M34 0 L14 0 C -2 0, -4 20, 14 20 C 21 20, 26 12, 34 20"
                fill="#DEC09A"
                stroke="#51443D"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Thumb rest */}
              <rect x="200" y="3" width="68" height="14" rx="7" fill="#CFA87B" stroke="#51443D" strokeOpacity="0.4" />
            </g>

            {/* Callout lines */}
            <path d="M96 58 L96 44" stroke="#51443D" strokeWidth="1.5" markerEnd={`url(#${arrowId})`} />
            <text x="96" y="106" textAnchor="middle" fill="#51443D" fontSize="11" fontWeight="700">
              Hook tip
            </text>

            <text x="165" y="106" textAnchor="middle" fill="#51443D" fontSize="11" fontWeight="700">
              Shaft (sizes loops)
            </text>

            <text x="322" y="106" textAnchor="middle" fill="#51443D" fontSize="11" fontWeight="700">
              Flat thumb rest
            </text>

            <text x="485" y="106" textAnchor="middle" fill="#51443D" fontSize="11" fontWeight="700">
              Handle
            </text>

            {/* Bottom: Two Grip Cards */}
            <rect x="28" y="132" width="280" height="94" rx="14" fill="#FFF9F2" stroke="#51443D" strokeOpacity="0.12" />
            <text x="46" y="156" fill="#51443D" fontSize="13" fontWeight="700">
              Pencil Grip
            </text>
            <text x="46" y="176" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              Hold near the thumb rest just like a pen.
            </text>
            <text x="46" y="194" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              Great for delicate finger control.
            </text>
            <g transform="translate(216, 198) rotate(-25)">
              <rect x="0" y="0" width="76" height="8" rx="4" fill="#DEC09A" stroke="#51443D" strokeWidth="1.3" />
            </g>

            <rect x="332" y="132" width="280" height="94" rx="14" fill="#DCD4EF" fillOpacity="0.32" stroke="#51443D" strokeOpacity="0.12" />
            <text x="350" y="156" fill="#51443D" fontSize="13" fontWeight="700">
              Knife Grip
            </text>
            <text x="350" y="176" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              Hold overhand from above like a butter knife.
            </text>
            <text x="350" y="194" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              Great for relaxed wrist movement.
            </text>
            <g transform="translate(524, 192) rotate(12)">
              <rect x="0" y="0" width="76" height="8" rx="4" fill="#DEC09A" stroke="#51443D" strokeWidth="1.3" />
            </g>
          </svg>
        );

      case 'yarn-weights':
        return (
          <svg
            viewBox="0 0 640 220"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Visual comparison of yarn thickness from thin Lace weight to Medium Worsted #4 (recommended for beginners) and Bulky weight"
          >
            <rect x="4" y="4" width="632" height="212" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />
            <text x="28" y="34" fill="#51443D" fontSize="13" fontWeight="700">
              Yarn Thickness &amp; Recommended Hook Sizes
            </text>

            {/* Row 1: Fine / Sport */}
            <text x="28" y="72" fill="#51443D" fontSize="12" fontWeight="700">
              2 · Fine / Sport
            </text>
            <line x1="185" y1="68" x2="395" y2="68" stroke="#B9C7B0" strokeWidth="3.5" strokeLinecap="round" />
            <text x="420" y="72" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              3.5 – 4.0 mm · Delicate socks &amp; baby items
            </text>

            {/* Row 2: DK / Light */}
            <text x="28" y="108" fill="#51443D" fontSize="12" fontWeight="700">
              3 · Light / DK
            </text>
            <line x1="185" y1="104" x2="395" y2="104" stroke="#DCD4EF" strokeWidth="6" strokeLinecap="round" />
            <text x="420" y="108" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              4.0 – 4.5 mm · Light garments &amp; shawls
            </text>

            {/* Row 3: Medium / Worsted (Highlighted) */}
            <rect x="20" y="124" width="600" height="40" rx="10" fill="#E8B7B2" fillOpacity="0.28" stroke="#51443D" strokeOpacity="0.22" />
            <text x="28" y="148" fill="#51443D" fontSize="12.5" fontWeight="700">
              4 · Medium (Best!)
            </text>
            <line x1="185" y1="144" x2="395" y2="144" stroke="#C97C76" strokeWidth="9.5" strokeLinecap="round" />
            <text x="420" y="148" fill="#51443D" fontSize="11.5" fontWeight="700">
              5.0 – 5.5 mm · Easiest to see &amp; learn
            </text>

            {/* Row 4: Bulky */}
            <text x="28" y="190" fill="#51443D" fontSize="12" fontWeight="700">
              5 · Bulky
            </text>
            <line x1="185" y1="186" x2="395" y2="186" stroke="#D5AE84" strokeWidth="14" strokeLinecap="round" />
            <text x="420" y="190" fill="#51443D" fillOpacity="0.8" fontSize="11.5">
              6.5 – 8.0 mm · Fast cozy scarves &amp; hats
            </text>
          </svg>
        );

      case 'stitch-anatomy':
        return (
          <svg
            viewBox="0 0 640 240"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Anatomy of a crochet stitch showing the front loop, back loop forming the top V, and the vertical stitch post underneath"
          >
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="7.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#51443D" />
              </marker>
            </defs>
            <rect x="4" y="4" width="632" height="232" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />

            {/* Three stitch posts with middle one highlighted */}
            {[0, 1, 2].map((idx) => {
              const x0 = 135 + idx * 125;
              const isFocus = idx === 1;
              return (
                <g key={idx} transform={`translate(${x0}, 86)`}>
                  <rect
                    x="18"
                    y="26"
                    width="64"
                    height="84"
                    rx="14"
                    fill={isFocus ? '#E8B7B2' : '#DCD4EF'}
                    fillOpacity={isFocus ? 0.5 : 0.4}
                    stroke="#51443D"
                    strokeOpacity={isFocus ? 0.35 : 0.15}
                    strokeWidth="1.5"
                  />
                  {/* Back loop */}
                  <path
                    d="M8 22 C 26 2, 74 2, 92 22"
                    stroke={isFocus ? '#6E5A94' : '#8A7E77'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Front loop */}
                  <path
                    d="M14 32 C 32 14, 68 14, 86 32"
                    stroke={isFocus ? '#A64B46' : '#6A5E57'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            {/* Labels + arrows */}
            <path d="M250 48 L296 86" stroke="#51443D" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
            <text x="150" y="44" fill="#6E5A94" fontSize="12" fontWeight="700">
              Back Loop (far side of V)
            </text>

            <path d="M430 56 L354 102" stroke="#51443D" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
            <text x="438" y="54" fill="#A64B46" fontSize="12" fontWeight="700">
              Front Loop (closest to you)
            </text>

            <path d="M460 176 L358 158" stroke="#51443D" strokeWidth="2" markerEnd={`url(#${arrowId})`} />
            <text x="468" y="180" fill="#51443D" fontSize="12" fontWeight="700">
              Stitch Post (gives height)
            </text>

            <text x="320" y="220" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="11.5" fontWeight="600">
              Standard crochet inserts the hook under BOTH the front and back loops together.
            </text>
          </svg>
        );

      case 'six-stitch-heights':
        return (
          <svg
            viewBox="0 0 640 230"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Side by side height comparison of Chain, Slip Stitch, Single Crochet, Half Double Crochet, Double Crochet, and Treble Crochet"
          >
            <rect x="4" y="4" width="632" height="222" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />
            <line x1="36" y1="168" x2="604" y2="168" stroke="#51443D" strokeOpacity="0.2" strokeWidth="2" />

            {[
              { abbr: 'ch', name: 'Chain', h: 16, fill: '#E8B7B2', turn: 'Base' },
              { abbr: 'sl st', name: 'Slip Stitch', h: 22, fill: '#B9C7B0', turn: '1 ch' },
              { abbr: 'sc', name: 'Single', h: 48, fill: '#B9C7B0', turn: '1 ch' },
              { abbr: 'hdc', name: 'Half Double', h: 72, fill: '#DCD4EF', turn: '2 ch' },
              { abbr: 'dc', name: 'Double', h: 98, fill: '#E8B7B2', turn: '3 ch' },
              { abbr: 'tr', name: 'Treble', h: 126, fill: '#DCD4EF', turn: '4 ch' },
            ].map((item, idx) => {
              const x = 58 + idx * 92;
              const y = 168 - item.h;
              return (
                <g key={item.abbr}>
                  <rect
                    x={x}
                    y={y}
                    width="58"
                    height={item.h}
                    rx="10"
                    fill={item.fill}
                    stroke="#51443D"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  <text
                    x={x + 29}
                    y={y - 8}
                    textAnchor="middle"
                    fill="#51443D"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {item.turn}
                  </text>
                  <text
                    x={x + 29}
                    y="188"
                    textAnchor="middle"
                    fill="#51443D"
                    fontSize="12.5"
                    fontWeight="700"
                  >
                    {item.abbr}
                  </text>
                  <text
                    x={x + 29}
                    y="204"
                    textAnchor="middle"
                    fill="#51443D"
                    fillOpacity="0.75"
                    fontSize="10.5"
                  >
                    {item.name}
                  </text>
                </g>
              );
            })}
          </svg>
        );

      case 'edge-counting':
        return (
          <svg
            viewBox="0 0 640 230"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Comparison of straight edges with stitch markers versus shrinking edges from skipped stitches and flaring edges from added stitches"
          >
            <rect x="4" y="4" width="632" height="222" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />

            {/* Card 1: Shrinking */}
            <rect x="24" y="24" width="184" height="182" rx="14" fill="#FFF9F2" stroke="#51443D" strokeOpacity="0.1" />
            <polygon points="84,64 148,64 166,144 66,144" fill="#E8B7B2" fillOpacity="0.55" stroke="#A64B46" strokeWidth="2" />
            <text x="116" y="168" textAnchor="middle" fill="#A64B46" fontSize="12" fontWeight="700">
              Shrinking Triangle
            </text>
            <text x="116" y="186" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Skipped end stitches
            </text>

            {/* Card 2: Flaring */}
            <rect x="228" y="24" width="184" height="182" rx="14" fill="#FFF9F2" stroke="#51443D" strokeOpacity="0.1" />
            <polygon points="262,64 378,64 352,144 288,144" fill="#DCD4EF" fillOpacity="0.6" stroke="#6E5A94" strokeWidth="2" />
            <text x="320" y="168" textAnchor="middle" fill="#6E5A94" fontSize="12" fontWeight="700">
              Flaring Fan
            </text>
            <text x="320" y="186" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Added extra stitches
            </text>

            {/* Card 3: Even Straight */}
            <rect x="432" y="24" width="184" height="182" rx="14" fill="#B9C7B0" fillOpacity="0.22" stroke="#51443D" strokeOpacity="0.2" />
            <rect x="470" y="64" width="108" height="80" rx="6" fill="#B9C7B0" fillOpacity="0.6" stroke="#51443D" strokeWidth="2" />
            {/* Two stitch markers */}
            <circle cx="470" cy="64" r="7" fill="#E8B7B2" stroke="#51443D" strokeWidth="1.5" />
            <circle cx="578" cy="64" r="7" fill="#E8B7B2" stroke="#51443D" strokeWidth="1.5" />
            <text x="524" y="168" textAnchor="middle" fill="#51443D" fontSize="12" fontWeight="700">
              Straight Edges
            </text>
            <text x="524" y="186" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Mark first &amp; last stitch
            </text>
          </svg>
        );

      case 'loop-placement':
      default:
        return (
          <svg
            viewBox="0 0 640 210"
            className="h-auto w-full"
            fill="none"
            role="img"
            aria-label="Diagram showing hook insertion under both loops for standard stitches versus Front Loop Only and Back Loop Only"
          >
            <defs>
              <marker
                id={arrowId}
                viewBox="0 0 10 10"
                refX="7.5"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M0 1.5 L8.5 5 L0 8.5 Z" fill="#51443D" />
              </marker>
            </defs>
            <rect x="4" y="4" width="632" height="202" rx="16" fill="#FFFFFF" stroke="#51443D" strokeOpacity="0.1" />

            {/* Panel 1: Both Loops */}
            <rect x="24" y="22" width="184" height="166" rx="12" fill="#B9C7B0" fillOpacity="0.22" stroke="#51443D" strokeOpacity="0.18" />
            <path d="M62 84 C 84 60, 148 60, 170 84" stroke="#51443D" strokeWidth="5" strokeLinecap="round" />
            <path d="M68 100 C 88 78, 144 78, 164 100" stroke="#A64B46" strokeWidth="5" strokeLinecap="round" />
            <path d="M116 44 L116 112" stroke="#51443D" strokeWidth="3" markerEnd={`url(#${arrowId})`} />
            <text x="116" y="148" textAnchor="middle" fill="#51443D" fontSize="12" fontWeight="700">
              Both Loops (Standard)
            </text>
            <text x="116" y="166" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Hook goes under full V
            </text>

            {/* Panel 2: Front Loop Only */}
            <rect x="228" y="22" width="184" height="166" rx="12" fill="#FFF9F2" stroke="#51443D" strokeOpacity="0.12" />
            <path d="M266 84 C 288 60, 352 60, 374 84" stroke="#51443D" strokeOpacity="0.3" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M272 100 C 292 78, 348 78, 368 100" stroke="#A64B46" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M320 124 L320 96" stroke="#51443D" strokeWidth="3" markerEnd={`url(#${arrowId})`} />
            <text x="320" y="148" textAnchor="middle" fill="#51443D" fontSize="12" fontWeight="700">
              Front Loop Only (FLO)
            </text>
            <text x="320" y="166" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Only closest strand
            </text>

            {/* Panel 3: Back Loop Only */}
            <rect x="432" y="22" width="184" height="166" rx="12" fill="#FFF9F2" stroke="#51443D" strokeOpacity="0.12" />
            <path d="M470 84 C 492 60, 556 60, 578 84" stroke="#6E5A94" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M476 100 C 496 78, 552 78, 572 100" stroke="#51443D" strokeOpacity="0.3" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M524 44 L524 72" stroke="#51443D" strokeWidth="3" markerEnd={`url(#${arrowId})`} />
            <text x="524" y="148" textAnchor="middle" fill="#51443D" fontSize="12" fontWeight="700">
              Back Loop Only (BLO)
            </text>
            <text x="524" y="166" textAnchor="middle" fill="#51443D" fillOpacity="0.8" fontSize="10.5">
              Creates stretchy ribbing
            </text>
          </svg>
        );
    }
  };

  return (
    <figure className="my-8 rounded-2xl border border-[#51443D]/10 bg-[#FFF9F2] p-3 sm:p-5">
      {renderDiagram()}
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#51443D]/75">
        {caption}
      </figcaption>
    </figure>
  );
}
