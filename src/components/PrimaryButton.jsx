import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function PrimaryButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  showArrow = true,
  className = '',
  ...rest
}) {
  const variants = {
    primary:
      'bg-[#244B37] text-[#FFF9ED] hover:bg-[#163628] border border-[#244B37]',
    secondary:
      'bg-transparent text-[#244B37] border border-[#244B37] hover:bg-[#244B37]/8',
    brass:
      'bg-transparent text-[#163628] border border-[#B89558] hover:bg-[#B89558]/15',
    wedding:
      'bg-[#63272D] text-[#FFF9ED] border border-[#B89558]/70 hover:bg-[#8A3E42]',
    darkLight:
      'bg-[#FFF9ED] text-[#163628] border border-[#B89558] hover:bg-[#F5EBD8]',
    darkOutline:
      'bg-transparent text-[#FFF9ED] border border-[#E8BC73] hover:bg-[#FFF9ED]/10',
  };

  const base = `inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-[5px] text-sm sm:text-[15px] font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
    variants[variant] || variants.primary
  } ${className}`;

  if (href) {
    return (
      <a href={href} className={base} {...rest}>
        <span>{children}</span>
        {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={base} {...rest}>
      <span>{children}</span>
      {showArrow && <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />}
    </button>
  );
}
