import React from 'react';

export function HeritageDivider({ variant = 'light', className = '' }) {
  const lineColor = variant === 'dark' ? 'bg-[#B89558]/40' : 'bg-[#B89558]/60';
  const diamondColor = variant === 'dark' ? 'border-[#E8BC73]' : 'border-[#B89558]';

  return (
    <div className={`flex items-center gap-3 my-4 ${className}`} aria-hidden="true">
      <span className={`h-[1px] flex-1 ${lineColor}`} />
      <span className={`w-2.5 h-2.5 rotate-45 border ${diamondColor}`} />
      <span className={`w-1.5 h-1.5 rounded-full ${variant === 'dark' ? 'bg-[#E8BC73]' : 'bg-[#244B37]'}`} />
      <span className={`w-2.5 h-2.5 rotate-45 border ${diamondColor}`} />
      <span className={`h-[1px] flex-1 ${lineColor}`} />
    </div>
  );
}
