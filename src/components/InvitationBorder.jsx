import React from 'react';

export function InvitationBorder({ children, className = '', innerClassName = '' }) {
  return (
    <div className={`relative border border-[#B89558] p-2 sm:p-3 ${className}`}>
      {/* Subtle ornamental corner accents */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#80602B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#80602B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#80602B]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#80602B]"
      />
      <div className={`border border-[#B89558]/40 ${innerClassName}`}>{children}</div>
    </div>
  );
}
