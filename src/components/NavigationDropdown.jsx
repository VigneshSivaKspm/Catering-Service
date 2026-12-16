import React from 'react';
import { ChevronDown } from 'lucide-react';

export function NavigationDropdown({
  label,
  items,
  isOpen,
  onToggle,
  onClose,
  onSelectItem,
  isActive,
}) {
  return (
    <div
      className="relative"
      onMouseLeave={onClose}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
        data-active={isActive ? 'true' : 'false'}
        className="nav-underline inline-flex items-center gap-1 py-2 text-[14px] xl:text-[15px] font-medium text-[#29322B] hover:text-[#244B37] transition-colors cursor-pointer whitespace-nowrap"
      >
        <span>{label}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#80602B] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="absolute left-0 top-full pt-2 z-50 w-72"
          role="menu"
        >
          <div className="rounded-[8px] bg-[#FFF9ED] border border-[#B89558] shadow-xl py-2">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                role="menuitem"
                onClick={() => {
                  if (onSelectItem) onSelectItem(item);
                  onClose();
                }}
                className="block px-4 py-2.5 text-sm text-[#29322B] hover:bg-[#E7EFDD] hover:text-[#163628] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
