import { useState } from 'react';

interface StitchImageProps {
  src: string;
  alt: string;
  label: string;
  abbreviation?: string;
  aspectClass?: string;
  className?: string;
}

export function StitchImage({
  src,
  alt,
  label,
  abbreviation,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: StitchImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4EDE4] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out"
        />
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
