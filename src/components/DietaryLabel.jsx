import React from 'react';
import { THEME } from '../config/theme';

export function DietaryLabel({ dietary, compact = false, className = '' }) {
  const cfg = THEME.dietaryBadges[dietary] || {
    code: 'INFO',
    label: dietary || 'Dietary Concept',
    color: '#29322B',
    bg: '#F5EBD8',
    border: '#B89558',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${className}`}
      style={{
        color: cfg.color,
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
      }}
    >
      <span
        aria-hidden="true"
        className="inline-block w-2 h-2 rounded-xs shrink-0"
        style={{ backgroundColor: cfg.color }}
      />
      <span>{compact ? cfg.code : cfg.label}</span>
    </span>
  );
}
