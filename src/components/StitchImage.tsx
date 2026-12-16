import { useState } from 'react';

interface StitchImageProps {
  src: string;
  alt: string;
  label: string;
  abbreviation?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
}

function getWebpSources(src: string): { webp640: string; webp1200: string } | null {
  if (!src.startsWith('/src/assets/images/') || !src.endsWith('.jpg')) {
    return null;
  }
  const base = src.slice(0, -4);
  return {
    webp640: `${base}-640w.webp`,
    webp1200: `${base}.webp`,
  };
}

export function StitchImage({
  src,
  alt,
  label,
  abbreviation,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 400px',
  width,
  height,
}: StitchImageProps) {
  const [hasError, setHasError] = useState(false);

  const isWide = aspectClass.includes('16/9');
  const resolvedWidth = width ?? (isWide ? 1376 : 1200);
  const resolvedHeight = height ?? (isWide ? 768 : 896);
  const webp = getWebpSources(src);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4EDE4] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <picture>
          {webp && (
            <source
              type="image/webp"
              srcSet={`${webp.webp640} 640w, ${webp.webp1200} 1200w`}
              sizes={sizes}
            />
          )}
          <img
            src={src}
            alt={alt}
            width={resolvedWidth}
            height={resolvedHeight}
            sizes={sizes}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding={priority ? 'sync' : 'async'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out"
          />
        </picture>
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF9F2] via-[#DCD4EF]/35 to-[#E8B7B2]/35 p-6 text-center"
        >
          <svg
            viewBox="0 0 80 48"
            className="mb-3 h-10 w-16 text-[#51443D]/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M8 24c8-14 20-14 28 0s20 14 28 0" />
            <path d="M16 24c8 14 20 14 28 0s20-14 28 0" opacity="0.55" />
          </svg>
          <p className="font-display text-lg text-[#51443D]">{label}</p>
          {abbreviation && (
            <p className="mt-1 text-xs font-semibold text-[#51443D]/70">
              Abbreviation: {abbreviation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
