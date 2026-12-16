import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DietaryLabel } from '../components/DietaryLabel';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { DESSERT_AND_BEVERAGE_TABS } from '../data/dessertCollections';
import { getMenuItemsByIds } from '../utils/menuSelectors';

export function DessertsAndBeverages({ onSelectMenuItem }) {
  const [activeTabId, setActiveTabId] = useState(DESSERT_AND_BEVERAGE_TABS[0].id);
  const activeTab =
    DESSERT_AND_BEVERAGE_TABS.find((t) => t.id === activeTabId) || DESSERT_AND_BEVERAGE_TABS[0];
  const items = getMenuItemsByIds(activeTab.canonicalItemIds);

  return (
    <section id="desserts-beverages" className="section-pad bg-[#F3E3DF]/75 border-y border-[#B89558]/40">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="11 / THE FINISHING TOUCH TO EVERY FEAST"
          title="Every Celebration Deserves a Little Sweetness."
          description="Sweet Endings, Beautiful Beginnings — explore heirloom Tamil Nadu sweets, chilled desserts, and 100% non-alcoholic celebration beverages."
          align="center"
        />

        {/* Collection Tabs */}
        <div className="flex flex-wrap justify-center gap-3">
          {DESSERT_AND_BEVERAGE_TABS.map((tab) => {
            const active = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                aria-pressed={active}
                className={`px-5 py-3 rounded-[5px] border text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#63272D] text-[#FFF9ED] border-[#63272D]'
                    : 'bg-[#FFF9ED] text-[#63272D] border-[#B89558] hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[10px] border border-[#B89558] bg-[#FFF9ED] p-5 sm:p-8 shadow-md">
          <div className="lg:col-span-5 aspect-[4/3] rounded-[8px] overflow-hidden border border-[#DED5C2]">
            <ImageWithFallback
              src={activeTab.image}
              alt={`${activeTab.label} celebration presentation`}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="secondary-heading text-[#63272D]">{activeTab.label}</h3>
              <p className="text-sm sm:text-base text-[#6B6B5E] mt-1">{activeTab.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((dish) => (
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

              {activeTab.presentationConcepts.map((concept) => (
                <div
                  key={concept.id}
                  className="sm:col-span-2 rounded-[6px] border border-dashed border-[#B89558] bg-[#F5EBD8]/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base text-[#63272D]">{concept.name}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#80602B]">
                      {concept.dietary}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#29322B] mt-1">{concept.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DemoNotice variant="maroon">
          All beverages showcased in this demonstration are 100% non-alcoholic. Dairy, tree-nut, and sugar contents must be verified with a real catering provider.
        </DemoNotice>
      </div>
    </section>
  );
}
