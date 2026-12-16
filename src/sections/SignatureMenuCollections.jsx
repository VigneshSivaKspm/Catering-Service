import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { DietaryLabel } from '../components/DietaryLabel';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SIGNATURE_MENUS } from '../data/signatureMenus';
import { getMenuItemsByIds } from '../utils/menuSelectors';

export function SignatureMenuCollections({
  activeCollectionId,
  onSelectCollection,
  onSelectMenuItem,
  onExploreForEvent,
}) {
  const activeCol =
    SIGNATURE_MENUS.find((c) => c.id === activeCollectionId) || SIGNATURE_MENUS[0];
  const canonicalDishes = getMenuItemsByIds(activeCol.menuItemIds);

  return (
    <section id="menu-collections" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="09 / THOUGHTFULLY CURATED FEASTS"
          title="Beautiful Menus for Meaningful Occasions."
          description="Eight signature menu collections referencing our canonical culinary dataset, styled like bespoke invitation menu folios."
        />

        {/* Collection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SIGNATURE_MENUS.map((col) => {
            const isSelected = col.id === activeCol.id;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => onSelectCollection(col.id)}
                aria-pressed={isSelected}
                className={`text-left p-4 rounded-[6px] border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37] shadow-md'
                    : 'bg-[#F5EBD8]/65 text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
                }`}
              >
                <span
                  className={`block text-[10px] font-semibold uppercase tracking-[0.18em] mb-1 ${
                    isSelected ? 'text-[#E8BC73]' : 'text-[#80602B]'
                  }`}
                >
                  {col.code} • {col.mealSession}
                </span>
                <span className="font-display text-base sm:text-lg leading-snug block">
                  {col.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Luxury Menu Folio */}
        <InvitationBorder className="bg-[#FFFDF7] rounded-[6px]" innerClassName="p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#B89558]">
                <ImageWithFallback
                  src={activeCol.image}
                  alt={activeCol.alt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                    {activeCol.code}
                  </span>
                  <DietaryLabel dietary={activeCol.dietaryClassification} />
                </div>
                <h3 className="secondary-heading text-[#163628]">{activeCol.title}</h3>
                <p className="text-sm text-[#6B6B5E]">
                  <strong className="text-[#163628]">Service style:</strong> {activeCol.serviceStyle}
                </p>
              </div>

              <PrimaryButton
                href="#quotation-preview"
                variant="primary"
                onClick={() => onExploreForEvent && onExploreForEvent(activeCol)}
              >
                Explore This Menu for My Event
              </PrimaryButton>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[#B89558]/40 pb-3">
                <h4 className="font-display text-xl text-[#163628]">
                  Sample Menu Selections ({canonicalDishes.length} Canonical Items)
                </h4>
                <span className="text-xs text-[#80602B] font-medium">
                  Click a dish to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {canonicalDishes.map((dish) => (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onSelectMenuItem && onSelectMenuItem(dish)}
                    className="text-left rounded-[6px] border border-[#DED5C2] bg-white p-3.5 hover:border-[#B89558] transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-base text-[#163628]">{dish.name}</span>
                      <DietaryLabel dietary={dish.dietary} compact={true} />
                    </div>
                    <p className="text-xs text-[#6B6B5E] mt-1">{dish.shortDescription}</p>
                  </button>
                ))}
              </div>

              <DemoNotice variant="ivory">
                {activeCol.demonstrationNotice} Selecting &ldquo;Explore This Menu for My Event&rdquo; updates only temporary quotation preview preferences — not an actual catering order.
              </DemoNotice>
            </div>
          </div>
        </InvitationBorder>
      </div>
    </section>
  );
}
