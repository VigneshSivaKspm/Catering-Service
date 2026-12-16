import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { ImageWithFallback } from './ImageWithFallback';

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 15);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#10271F]/95 text-[#FFF9ED] flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${item.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#E8BC73]">
            {item.category} • {activeIndex + 1} of {items.length}
          </p>
          <h3 className="font-display text-lg sm:text-2xl text-[#FFF9ED]">{item.title}</h3>
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#B89558] bg-[#163628] text-[#FFF9ED] hover:bg-[#244B37] cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Main Image Frame */}
      <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous gallery image"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#B89558]/70 bg-[#163628]/90 text-[#FFF9ED] hover:bg-[#244B37] mr-4 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={1.75} />
        </button>

        <div className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden rounded-[8px] border border-[#B89558]/50 bg-[#0b1c16]">
          <ImageWithFallback
            src={item.image}
            alt={`${item.title} — representative catering demonstration imagery`}
            loading="eager"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next gallery image"
          className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#B89558]/70 bg-[#163628]/90 text-[#FFF9ED] hover:bg-[#244B37] ml-4 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={1.75} />
        </button>
      </div>

      {/* Mobile Touch Controls & Notice */}
      <div className="max-w-6xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex sm:hidden items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[5px] border border-[#B89558] bg-[#163628] text-sm"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[5px] border border-[#B89558] bg-[#163628] text-sm"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs text-[#E7EFDD]/80 text-center sm:text-left">
          Representative demonstration imagery only — does not depict verified LEO Catering Services events.
        </p>
      </div>
    </div>
  );
}
