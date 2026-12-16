import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BUFFET_ZONES } from '../data/buffetZones';

export function ReceptionBuffet({ onSelectCollection }) {
  const [activeZoneId, setActiveZoneId] = useState(BUFFET_ZONES[0].id);
  const activeZone =
    BUFFET_ZONES.find((z) => z.id === activeZoneId) || BUFFET_ZONES[0];

  return (
    <section id="reception-buffet" className="section-pad bg-[#63272D] text-[#FFF9ED]">
      <div className="content-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="05 / AN EVENING OF EXTRAORDINARY FLAVOURS"
            title="An Impressive Feast for a Beautiful Evening."
            description="The Reception Banquet — explore eight conceptual buffet zones arranged for multi-cuisine evening wedding receptions."
            variant="dark"
          />
          <PrimaryButton
            href="#menu-collections"
            variant="darkLight"
            onClick={() => onSelectCollection && onSelectCollection('col-multi-cuisine-reception')}
          >
            Explore Reception Buffet Concepts
          </PrimaryButton>
        </div>

        {/* Panoramic Buffet Display */}
        <div
          className="relative rounded-[10px] overflow-hidden border border-[#B89558] aspect-[21/9] min-h-[240px]"
          data-aos="fade-up"
        >
          <ImageWithFallback
            src="/assets/images/receptions/reception-buffet.jpg"
            alt="Panoramic evening wedding reception buffet arrangement"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10271F]/80 via-transparent to-transparent flex items-end p-5 sm:p-8">
            <p className="editorial-annotation text-[#FFF9ED]">
              Warm evening illumination, brass chafing vessels &amp; curated buffet station signage.
            </p>
          </div>
        </div>

        {/* Selectable Buffet-Zone Directory */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {BUFFET_ZONES.map((zone) => {
              const selected = zone.id === activeZoneId;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  aria-pressed={selected}
                  className={`flex items-center gap-3 text-left px-4 py-3 rounded-[6px] border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFF9ED] text-[#63272D] border-[#E8BC73] shadow-md'
                      : 'bg-[#4d1d22]/80 text-[#FFF9ED] border-[#B89558]/40 hover:border-[#E8BC73]'
                  }`}
                >
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-[3px] ${
                      selected ? 'bg-[#63272D] text-[#FFF9ED]' : 'bg-[#8A3E42] text-[#E8BC73]'
                    }`}
                  >
                    {zone.number}
                  </span>
                  <span className="font-display text-base sm:text-lg">{zone.name}</span>
                </button>
              );
            })}
          </div>

          <div
            className="lg:col-span-7 rounded-[10px] border border-[#B89558] bg-[#FFF9ED] text-[#29322B] overflow-hidden shadow-xl"
            aria-live="polite"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <ImageWithFallback
                src={activeZone.image}
                alt={activeZone.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8A3E42]">
                Reception Zone {activeZone.number}
              </p>
              <h3 className="secondary-heading text-[#63272D]">{activeZone.name}</h3>
              <p className="text-base text-[#29322B] leading-relaxed">{activeZone.description}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeZone.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1 rounded-[4px] bg-[#F3E3DF] text-xs font-semibold text-[#63272D]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <DemoNotice variant="dark">
          Reception buffet zones are illustrative visual concepts and do not represent an actual venue layout or operational catering plan.
        </DemoNotice>
      </div>
    </section>
  );
}
