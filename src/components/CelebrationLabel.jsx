import React from 'react';
import { THEME } from '../config/theme';

export function CelebrationLabel({ category, className = '' }) {
  const style = THEME.eventCategoryStyles[category] || {
    bg: '#244B37',
    text: '#FFF9ED',
    label: category,
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-[4px] text-xs font-semibold tracking-wider uppercase ${className}`}
      style={{ backgroundColor: style.bg, color: style.text }}
    >
      {style.label || category}
    </span>
  );
}
