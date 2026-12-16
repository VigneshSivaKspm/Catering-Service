import React from 'react';
import { Info } from 'lucide-react';

export function DemoNotice({ children, variant = 'ivory', className = '' }) {
  const styles = {
    ivory: 'bg-[#F5EBD8]/85 border-[#B89558]/60 text-[#29322B]',
    leaf: 'bg-[#E7EFDD] border-[#244B37]/30 text-[#163628]',
    dark: 'bg-[#10271F]/80 border-[#B89558]/50 text-[#FFF9ED]',
    maroon: 'bg-[#F3E3DF] border-[#8A3E42]/40 text-[#63272D]',
  };

  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-[6px] border px-4 py-3 text-xs sm:text-[13px] leading-relaxed ${
        styles[variant] || styles.ivory
      } ${className}`}
    >
      <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#80602B]" strokeWidth={1.75} aria-hidden="true" />
      <p className="m-0">{children}</p>
    </div>
  );
}
