import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_NOTICE,
} from '../data/gallery';

export function GrandFeastGallery({ onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('All Celebrations');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All Celebrations') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="grand-feast-gallery" className="section-pad bg-[#F5EBD8]/70 border-y border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="26 / A COLLECTION OF CELEBRATION EXPERIENCES"
          title="Delicious Moments, Beautifully Presented."
          description="The Beauty of a Beautifully Served Feast — browse 36 representative culinary, buffet, live-counter, and banquet demonstration photographs."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`px-3.5 py-2 rounded-[5px] border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                    : 'bg-[#FFF9ED] text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Luxury Editorial Photographic Mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, idx) => {
            const spanClass =
              item.size === 'wide'
                ? 'sm:col-span-2 aspect-[16/10]'
                : item.size === 'tall'
                ? 'aspect-[4/4] sm:aspect-[4/5]'
                : 'aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(filteredItems, idx)}
                className={`group relative rounded-[8px] overflow-hidden border border-[#B89558]/60 bg-[#163628] text-left cursor-pointer ${spanClass}`}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={`${item.title} — representative catering demonstration photo`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10271F]/90 via-[#10271F]/20 to-transparent flex flex-col justify-between p-4">
                  <div className="flex justify-end">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#10271F]/80 text-[#E8BC73] opacity-90 group-hover:opacity-100">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8BC73]">
                      {item.category}
                    </span>
                    <span className="font-display text-base sm:text-lg text-[#FFF9ED] leading-snug block">
                      {item.title}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <DemoNotice variant="ivory">{GALLERY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
