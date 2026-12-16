import React, { useState } from 'react';
import { BRAND } from '../config/brand';

export function BrandLogo({
  variant = 'light',
  size = 'header',
  showTagline = true,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND.localLogoPath);

  const heightClasses = {
    header: 'h-9 sm:h-11 lg:h-[50px]',
    mobile: 'h-9',
    footer: 'h-11 lg:h-[52px]',
  };

  const titleColor = variant === 'dark' ? 'text-[#FFF9ED]' : 'text-[#244B37]';
  const taglineColor = variant === 'dark' ? 'text-[#E8BC73]' : 'text-[#80602B]';
  const badgeSurface =
    variant === 'dark'
      ? 'bg-[#FFF9ED]/95 border border-[#B89558]/50'
      : 'bg-white/95 border border-[#DED5C2]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-md px-1.5 py-1 shadow-xs shrink-0 ${badgeSurface}`}
      >
        <img
          src={imgSrc}
          alt={`${BRAND.businessName} official logo`}
          onError={() => {
            if (imgSrc !== BRAND.officialLogoUrl) {
              setImgSrc(BRAND.officialLogoUrl);
            }
          }}
          className={`${heightClasses[size] || heightClasses.header} w-auto object-contain block`}
          loading="eager"
          decoding="async"
        />
      </span>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display text-base sm:text-lg lg:text-[21px] tracking-tight whitespace-nowrap ${titleColor}`}
        >
          {BRAND.businessName}
        </span>
        {showTagline && (
          <span
            className={`text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase whitespace-nowrap ${taglineColor}`}
          >
            {BRAND.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
