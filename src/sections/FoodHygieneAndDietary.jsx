import React from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  FOOD_INFORMATION_AREAS,
  POTENTIAL_ALLERGENS,
  FOOD_SAFETY_NOTICE,
} from '../data/dietaryInformation';

export function FoodHygieneAndDietary() {
  return (
    <section id="food-hygiene-dietary" className="section-pad bg-[#E7EFDD]/70 border-y border-[#244B37]/20">
      <div className="content-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="21 / RESPONSIBLE CULINARY HOSPITALITY"
              title="Thoughtful Catering Begins With Clear Information."
              description="Families and event organisers may wish to understand ingredient information, dietary requirements, food-handling arrangements and actual catering procedures before selecting a real service provider."
            />
          </div>
          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="aspect-[16/10] rounded-[10px] overflow-hidden border border-[#B89558] shadow-md">
              <ImageWithFallback
                src="/assets/images/kitchen/commercial-kitchen.jpg"
                alt="Clean culinary preparation area and organised equipment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Ten Illustrative Food Information Areas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FOOD_INFORMATION_AREAS.map((area, idx) => (
            <article
              key={area.number}
              className="rounded-[8px] border border-[#244B37]/25 bg-[#FFF9ED] p-4 space-y-2"
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 50}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#80602B]">{area.number}</span>
                <ShieldCheck className="w-4 h-4 text-[#244B37]" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg text-[#163628] leading-snug">{area.title}</h3>
              <p className="text-xs text-[#6B6B5E] leading-relaxed">{area.description}</p>
            </article>
          ))}
        </div>

        {/* Potential Allergen Information Panel */}
        <div className="rounded-[10px] border border-[#B89558] bg-white p-6 sm:p-8 space-y-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#9A551C] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl text-[#163628]">
                Potential Allergen Considerations
              </h3>
              <p className="text-sm text-[#6B6B5E] mt-1">
                Illustrative menus on this demonstration site may include recipes containing ingredients such as the examples below (not an exhaustive allergen list; absence of a label never guarantees safety):
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {POTENTIAL_ALLERGENS.map((allergen) => (
              <span
                key={allergen}
                className="px-3 py-1.5 rounded-[4px] bg-[#F5EBD8] border border-[#DED5C2] text-xs sm:text-sm font-medium text-[#29322B]"
              >
                {allergen}
              </span>
            ))}
          </div>
        </div>

        <DemoNotice variant="leaf">{FOOD_SAFETY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
