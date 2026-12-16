import React from 'react';
import { HeritageDivider } from './HeritageDivider';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  variant = 'light',
  className = '',
}) {
  const isCenter = align === 'center';
  const eyebrowColor = variant === 'dark' ? 'text-[#E8BC73]' : 'text-[#80602B]';
  const titleColor = variant === 'dark' ? 'text-[#FFF9ED]' : 'text-[#163628]';
  const descColor = variant === 'dark' ? 'text-[#E7EFDD]/90' : 'text-[#6B6B5E]';

  return (
    <div
      className={`${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
      data-aos="fade-up"
    >
      {eyebrow && (
        <p className={`section-eyebrow mb-3 ${eyebrowColor}`}>{eyebrow}</p>
      )}
      <h2 className={`major-heading ${titleColor}`}>{title}</h2>
      <div className={isCenter ? 'max-w-xs mx-auto' : 'max-w-xs'}>
        <HeritageDivider variant={variant} />
      </div>
      {description && (
        <p className={`mt-3 text-base sm:text-lg leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
