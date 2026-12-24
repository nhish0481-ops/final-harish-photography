import React from 'react';

interface BrandLogoProps {
  variant?: 'full' | 'compact' | 'transparent';
  className?: string;
  animateAperture?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'full',
  className = '',
  animateAperture = false,
}) => {
  const isCompact = variant === 'compact';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 64 64"
          className={isCompact ? 'w-9 h-9' : 'w-11 h-11 md:w-12 md:h-12'}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="28" stroke="#C99B42" strokeWidth="1.25" strokeOpacity="0.85" />
          <circle cx="32" cy="32" r="22.5" stroke="#68182B" strokeWidth="0.9" strokeDasharray="3 3.5" />
          <g
            stroke="#C99B42"
            strokeWidth="1.35"
            strokeLinecap="round"
            className={animateAperture ? 'origin-center transition-transform duration-700 group-hover:rotate-45' : ''}
          >
            <path d="M32 10 L38.5 24" />
            <path d="M47.5 16.5 L40 29.5" />
            <path d="M54 32 L40 38.5" />
            <path d="M47.5 47.5 L34.5 40" />
            <path d="M32 54 L25.5 40" />
            <path d="M16.5 47.5 L24 34.5" />
            <path d="M10 32 L24 25.5" />
            <path d="M16.5 16.5 L29.5 24" />
          </g>
          <circle cx="32" cy="32" r="7.5" stroke="#C99B42" strokeWidth="1.35" />
          <circle cx="32" cy="32" r="2.4" fill="#68182B" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-engraved)] tracking-[0.26em] ${
            variant === 'transparent' || variant === 'compact' ? 'text-[#F3E8D9]' : 'text-[#C99B42]'
          } font-semibold ${isCompact ? 'text-sm' : 'text-base md:text-lg'}`}
        >
          HARISH
        </span>
        <span
          className={`font-[var(--font-sans)] tracking-[0.34em] ${
            variant === 'transparent' || variant === 'compact' ? 'text-[#F3E8D9]' : 'text-[#171310]'
          } uppercase mt-1 ${isCompact ? 'text-[8px]' : 'text-[9px] md:text-[10px]'}`}
        >
          PHOTO STUDIOS
        </span>
        {variant === 'full' && (
          <span className="hidden sm:block text-[8px] tracking-[0.3em] text-[#68182B] uppercase mt-1 font-medium">
            Thirukkadaiyur
          </span>
        )}
      </div>
    </div>
  );
};
