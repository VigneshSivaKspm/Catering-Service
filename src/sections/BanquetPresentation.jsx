import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { PRESENTATION_STYLES } from '../data/presentationStyles';

export function BanquetPresentation() {
  const [selectedId, setSelectedId] = useState(PRESENTATION_STYLES[0].id);
  const active =
    PRESENTATION_STYLES.find((s) => s.id === selectedId) || PRESENTATION_STYLES[0];

  return (
    <section id="banquet-presentation" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="16 / THE BEAUTY OF PRESENTATION"
          title="A Feast Should Look as Beautiful as the Occasion."
          description="Explore six illustrative catering presentation lookbook styles showing how table layout, serving vessels, and atmosphere adapt across celebrations."
        />

        {/* Style Selector Pills */}
        <div className="flex flex-wrap gap-2.5">
          {PRESENTATION_STYLES.map((style) => {
            const selected = style.id === selectedId;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => setSelectedId(style.id)}
                aria-pressed={selected}
                className={`px-4 py-2.5 rounded-[5px] border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                    : 'bg-[#F5EBD8]/70 text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
                }`}
              >
                {style.number} — {style.title}
              </button>
            );
          })}
        </div>

        {/* Lookbook Viewer */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[10px] border border-[#B89558] bg-white p-5 sm:p-8 shadow-md"
          aria-live="polite"
        >
          <div className="lg:col-span-7 aspect-[16/10] rounded-[8px] overflow-hidden border border-[#DED5C2]">
            <ImageWithFallback
              src={active.image}
              alt={active.alt}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                {active.number}
              </p>
              <h3 className="secondary-heading text-[#163628] mt-1">{active.title}</h3>
              <p className="text-base text-[#29322B] leading-relaxed mt-3">
                {active.description}
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#DED5C2]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#244B37] mb-1.5">
                  Suitable Occasion Examples
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {active.suitableOccasions.map((occ) => (
                    <span
                      key={occ}
                      className="px-2.5 py-1 rounded-[4px] bg-[#E7EFDD] text-xs font-medium text-[#163628]"
                    >
                      {occ}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-1">
                  Illustrative Menu Collection References
                </p>
                <p className="text-sm text-[#29322B]">{active.menuCollectionRefs.join(' • ')}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6B6B5E] mb-1">
                  General Venue Considerations
                </p>
                <p className="text-sm text-[#6B6B5E]">{active.venueConsiderations}</p>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice variant="ivory">
          Presentation lookbooks are conceptual illustrations only and do not constitute structural engineering plans, approved venue floor plans, or verified seating capacities.
        </DemoNotice>
      </div>
    </section>
  );
}
