import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ConceptualBanquetLayout } from '../components/ConceptualBanquetLayout';
import { HOSPITALITY_FEATURES } from '../data/banquetLayout';

export function HospitalityArrangements() {
  return (
    <section id="hospitality-arrangements" className="section-pad bg-[#E7EFDD]/60 border-y border-[#DED5C2]">
      <div className="content-container space-y-12">
        <SectionHeading
          eyebrow="17 / HOSPITALITY BEYOND THE MENU"
          title="Thoughtful Details Make Every Guest Feel Welcome."
          description="Explore eight illustrative hospitality areas and a simplified conceptual banquet layout showing how guest flow and food stations relate."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOSPITALITY_FEATURES.map((feat, idx) => (
            <article
              key={feat.id}
              className="rounded-[8px] border border-[#B89558]/50 bg-[#FFF9ED] p-5 space-y-2"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#80602B]">
                {feat.number}
              </span>
              <h3 className="font-display text-lg sm:text-xl text-[#163628]">{feat.title}</h3>
              <p className="text-xs sm:text-sm text-[#6B6B5E] leading-relaxed">
                {feat.description}
              </p>
            </article>
          ))}
        </div>

        <ConceptualBanquetLayout />
      </div>
    </section>
  );
}
