import React, { useState } from 'react';
import { Flame } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LIVE_COUNTERS } from '../data/liveCounters';

export function LiveFoodCounters() {
  const [selectedId, setSelectedId] = useState(LIVE_COUNTERS[0].id);
  const selected =
    LIVE_COUNTERS.find((c) => c.id === selectedId) || LIVE_COUNTERS[0];

  return (
    <section id="live-counters" className="section-pad bg-[#244B37] text-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="10 / FOOD EXPERIENCES IN MOTION"
          title="Let the Feast Become Part of the Celebration."
          description="The Celebration Food Theatre — explore ten conceptual live food station experiences crafted to bring visual warmth and variety to event dining."
          variant="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 10 Station Numbered Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {LIVE_COUNTERS.map((counter) => {
              const active = counter.id === selectedId;
              return (
                <button
                  key={counter.id}
                  type="button"
                  onClick={() => setSelectedId(counter.id)}
                  aria-pressed={active}
                  className={`text-left p-3.5 rounded-[6px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFF9ED] text-[#163628] border-[#E8BC73] shadow-lg'
                      : 'bg-[#163628] text-[#FFF9ED] border-[#B89558]/40 hover:border-[#E8BC73]'
                  }`}
                >
                  <span
                    className={`block text-[11px] font-bold tracking-[0.16em] ${
                      active ? 'text-[#80602B]' : 'text-[#E8BC73]'
                    }`}
                  >
                    STATION {counter.number}
                  </span>
                  <span className="font-display text-base leading-snug block mt-0.5">
                    {counter.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Station Exhibition Card */}
          <div
            className="lg:col-span-7 rounded-[10px] border border-[#B89558] bg-[#10271F] overflow-hidden shadow-2xl"
            aria-live="polite"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <ImageWithFallback
                src={selected.image}
                alt={selected.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-[4px] bg-[#10271F]/90 border border-[#E8BC73]/60 text-[#E8BC73] text-xs font-semibold uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5" />
                <span>Signage Concept {selected.number}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <h3 className="secondary-heading text-[#FFF9ED]">{selected.name}</h3>
              <p className="text-base text-[#E7EFDD]/90 leading-relaxed">{selected.description}</p>
              <div className="rounded-[6px] bg-[#163628] border border-[#B89558]/40 p-4 text-xs sm:text-sm text-[#F5EBD8]">
                <strong className="text-[#E8BC73]">Dietary &amp; Variant Note:</strong>{' '}
                {selected.dietaryNote}
              </div>
            </div>
          </div>
        </div>

        <DemoNotice variant="dark">
          Live food counter stations are illustrative presentation concepts. Actual cooking equipment, ventilation, electrical or gas approvals, staffing, and station availability must be verified with a real catering provider and venue management.
        </DemoNotice>
      </div>
    </section>
  );
}
