import React from 'react';
import { ChefHat, UtensilsCrossed } from 'lucide-react';

export function CateringTeamPortrait({ name, role, size = 'md' }) {
  const initials = name
    .replace(/^Chef\s+/i, '')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const isExecutive = size === 'lg';

  return (
    <div
      className={`relative overflow-hidden border border-[#B89558] bg-gradient-to-b from-[#163628] to-[#10271F] flex flex-col items-center justify-center text-center p-6 ${
        isExecutive ? 'aspect-[4/5] rounded-[10px]' : 'aspect-[4/4] rounded-[8px]'
      }`}
      role="img"
      aria-label={`Illustrative profile emblem for fictional team member ${name}, ${role}`}
    >
      {/* Subtle corner rules */}
      <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#E8BC73]/60" aria-hidden="true" />
      <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#E8BC73]/60" aria-hidden="true" />
      <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#E8BC73]/60" aria-hidden="true" />
      <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#E8BC73]/60" aria-hidden="true" />

      <div
        className={`rounded-full border-2 border-[#E8BC73] bg-[#244B37] flex flex-col items-center justify-center shadow-lg ${
          isExecutive ? 'w-32 h-32' : 'w-20 h-20'
        }`}
      >
        {isExecutive ? (
          <ChefHat className="w-7 h-7 text-[#E8BC73] mb-1" strokeWidth={1.5} aria-hidden="true" />
        ) : (
          <UtensilsCrossed className="w-4 h-4 text-[#E8BC73] mb-0.5" strokeWidth={1.5} aria-hidden="true" />
        )}
        <span className={`font-display text-[#FFF9ED] ${isExecutive ? 'text-3xl' : 'text-xl'}`}>
          {initials}
        </span>
      </div>

      <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#E8BC73] font-semibold">
        Illustrative Profile
      </p>
      <p className="mt-1 text-xs text-[#E7EFDD]/80 max-w-[200px]">
        Fictional Culinary &amp; Hospitality Persona
      </p>
    </div>
  );
}
