import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BRAND } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export function MobileMenu({
  open,
  onClose,
  onSelectService,
  onSelectCollection,
}) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menusOpen, setMenusOpen] = useState(false);
  const closeBtnRef = useRef(null);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#244B37] text-[#FFF9ED] flex flex-col overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Subtle top invitation accent */}
      <div className="textile-border-top shrink-0" />

      <div className="flex items-center justify-between px-5 py-4 border-b border-[#B89558]/40">
        <BrandLogo variant="dark" size="mobile" showTagline={true} />
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#B89558]/70 bg-[#163628] text-[#FFF9ED] cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 px-5 py-6 space-y-2" aria-label="Mobile primary navigation">
        <a
          href="#our-story"
          onClick={onClose}
          className="block py-3 text-xl font-display border-b border-[#B89558]/25 text-[#FFF9ED]"
        >
          Our Story
        </a>

        {/* Expandable Catering Services */}
        <div className="border-b border-[#B89558]/25">
          <button
            type="button"
            onClick={() => setServicesOpen((v) => !v)}
            aria-expanded={servicesOpen}
            className="w-full flex items-center justify-between py-3 text-xl font-display text-[#FFF9ED] cursor-pointer"
          >
            <span>Catering Services</span>
            <ChevronDown
              className={`w-5 h-5 text-[#E8BC73] transition-transform ${
                servicesOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {servicesOpen && (
            <div className="pb-3 pl-3 space-y-1.5">
              {BRAND.navigation.serviceDropdown.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    if (item.serviceId && onSelectService) onSelectService(item.serviceId);
                    onClose();
                  }}
                  className="block py-2 text-sm text-[#E7EFDD] hover:text-[#E8BC73]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <a
          href="#wedding-catering"
          onClick={onClose}
          className="block py-3 text-xl font-display border-b border-[#B89558]/25 text-[#FFF9ED]"
        >
          Wedding Catering
        </a>

        {/* Expandable Menu Collections */}
        <div className="border-b border-[#B89558]/25">
          <button
            type="button"
            onClick={() => setMenusOpen((v) => !v)}
            aria-expanded={menusOpen}
            className="w-full flex items-center justify-between py-3 text-xl font-display text-[#FFF9ED] cursor-pointer"
          >
            <span>Menu Collections</span>
            <ChevronDown
              className={`w-5 h-5 text-[#E8BC73] transition-transform ${
                menusOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {menusOpen && (
            <div className="pb-3 pl-3 space-y-1.5">
              {BRAND.navigation.menuDropdown.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    if (item.collectionId && onSelectCollection) onSelectCollection(item.collectionId);
                    onClose();
                  }}
                  className="block py-2 text-sm text-[#E7EFDD] hover:text-[#E8BC73]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <a
          href="#event-portfolio"
          onClick={onClose}
          className="block py-3 text-xl font-display border-b border-[#B89558]/25 text-[#FFF9ED]"
        >
          Event Portfolio
        </a>

        <a
          href="#contact"
          onClick={onClose}
          className="block py-3 text-xl font-display border-b border-[#B89558]/25 text-[#FFF9ED]"
        >
          Contact
        </a>

        <div className="pt-6">
          <a
            href="#quotation-preview"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-[5px] bg-[#FFF9ED] text-[#163628] font-semibold text-base border border-[#B89558]"
          >
            <span>Plan Your Feast</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
          <p className="mt-4 text-xs text-[#E7EFDD]/80 text-center">
            {BRAND.demonstrationStatus.shortNotice}
          </p>
        </div>
      </nav>
    </div>
  );
}
