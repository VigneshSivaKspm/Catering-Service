import React from 'react';

export function KolamDecoration({ className = 'w-16 h-16 text-[#B89558]', opacity = 0.55 }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ opacity }}
    >
      <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      <path
        d="M60 12 C72 34, 86 48, 108 60 C86 72, 72 86, 60 108 C48 86, 34 72, 12 60 C34 48, 48 34, 60 12 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M26 26 C46 38, 74 38, 94 26 C82 46, 82 74, 94 94 C74 82, 46 82, 26 94 C38 74, 38 46, 26 26 Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="60" cy="60" r="9" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="2.5" fill="currentColor" />
      <circle cx="60" cy="28" r="2" fill="currentColor" />
      <circle cx="60" cy="92" r="2" fill="currentColor" />
      <circle cx="28" cy="60" r="2" fill="currentColor" />
      <circle cx="92" cy="60" r="2" fill="currentColor" />
    </svg>
  );
}
