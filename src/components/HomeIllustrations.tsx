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
          priority
          sizes="(max-width: 1024px) 92vw, 560px"
          width={1200}
          height={896}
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
          d="M64 180 C 102 162, 148 168, 170 194"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d="M72 204 C 102 190, 138 194, 158 214"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.28"
          strokeLinecap="round"
        />
        <path
          d="M94 130 C 118 158, 122 198, 104 234"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.22"
          strokeLinecap="round"
        />

        <path
          d="M168 184 C 210 184, 215 130, 245 128 C 266 126, 268 152, 248 154 C 232 156, 234 128, 266 126 C 288 124, 294 146, 316 144"
          stroke="#51443D"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <rect
          x="212"
          y="188"
          width="136"
          height="58"
          rx="12"
          fill="#B9C7B0"
          fillOpacity="0.45"
          stroke="#51443D"
          strokeWidth="2"
          strokeOpacity="0.3"
        />
        <path
          d="M228 206 Q 238 196 248 206 T 268 206 T 288 206 T 308 206 T 328 206"
          stroke="#51443D"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M228 226 Q 238 216 248 226 T 268 226 T 288 226 T 308 226 T 328 226"
          stroke="#51443D"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        <g transform="translate(225 78) rotate(22)">
          <rect
            x="0"
            y="8"
            width="138"
            height="12"
            rx="6"
            fill="#51443D"
          />
          <rect
            x="38"
            y="6"
            width="42"
            height="16"
            rx="8"
            fill="#DCD4EF"
            stroke="#51443D"
            strokeWidth="2"
          />
          <path
            d="M0 14 C -14 14, -18 2, -6 2 C 0 2, 2 8, -3 10"
            stroke="#51443D"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        <circle cx="88" cy="84" r="10" fill="#DCD4EF" />
        <circle cx="348" cy="88" r="8" fill="#B9C7B0" />
      </svg>
    </div>
  );
}
