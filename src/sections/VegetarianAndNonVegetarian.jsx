import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DietaryLabel } from '../components/DietaryLabel';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  VEGETARIAN_COLLECTION_FEATURES,
  NON_VEGETARIAN_COLLECTION_FEATURES,
} from '../data/cuisineCategories';

export function VegetarianAndNonVegetarian() {
  return (
    <section id="culinary-collections" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="07 / MENUS FOR DIFFERENT PREFERENCES"
          title="Traditional Favourites. Delicious Variety."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Collection A — Vegetarian Heritage Collection */}
          <article
            className="rounded-[10px] border border-[#244B37]/30 bg-[#E7EFDD] text-[#163628] overflow-hidden flex flex-col justify-between"
            data-aos="fade-right"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden relative">
                <ImageWithFallback
                  src="/assets/images/vegetarian/paneer-curry.jpg"
                  alt="Vegetarian Indian celebration culinary dishes"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <DietaryLabel dietary="Vegetarian" />
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#244B37]">
                  Collection A
                </p>
                <h3 className="secondary-heading text-[#163628]">
                  The Vegetarian Heritage Collection
                </h3>
                <p className="text-sm sm:text-base text-[#29322B] leading-relaxed">
                  Celebrating traditional Tamil Nadu vegetarian delicacies, rich paneer gravies, fragrant vegetable biryani, and classic sweets.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {VEGETARIAN_COLLECTION_FEATURES.map((dish) => (
                    <div
                      key={dish}
                      className="flex items-center gap-2 rounded-[4px] bg-white/85 border border-[#244B37]/20 px-3 py-2 text-sm font-medium text-[#163628]"
                    >
                      <span className="w-2 h-2 rounded-xs bg-[#267345] shrink-0" aria-hidden="true" />
                      <span>{dish}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Collection B — Grand Non-Vegetarian Feast */}
          <article
            className="rounded-[10px] border border-[#B89558] bg-[#63272D] text-[#FFF9ED] overflow-hidden flex flex-col justify-between"
            data-aos="fade-left"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden relative">
                <ImageWithFallback
                  src="/assets/images/non-vegetarian/biryani-handi.jpg"
                  alt="Grand non-vegetarian biryani and celebration curries"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <DietaryLabel dietary="Non-Vegetarian" />
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73]">
                  Collection B
                </p>
                <h3 className="secondary-heading text-[#FFF9ED]">
                  The Grand Non-Vegetarian Feast
                </h3>
                <p className="text-sm sm:text-base text-[#F3E3DF] leading-relaxed">
                  A festive celebration spread pairing aromatic Kongu-style biryani, Chettinad spice blends, grilled starters, and coastal curries.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {NON_VEGETARIAN_COLLECTION_FEATURES.map((dish) => (
                    <div
                      key={dish}
                      className="flex items-center justify-between gap-2 rounded-[4px] bg-[#4d1d22] border border-[#B89558]/40 px-3 py-2 text-sm font-medium text-[#FFF9ED]"
                    >
                      <span>{dish}</span>
                      {dish === 'Egg masala' && (
                        <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#9A551C] text-[#FFF9ED]">
                          Egg
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        <DemoNotice variant="ivory">
          Dietary markers clearly distinguish Vegetarian, Egg-Containing, and Non-Vegetarian recipe concepts. This demonstration does not claim separate vegetarian kitchens, zero cross-contact, certified vegan/Jain/Halal catering, or allergen-free preparations; actual kitchen procedures must be verified with a real catering provider.
        </DemoNotice>
      </div>
    </section>
  );
}
