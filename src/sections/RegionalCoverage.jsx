import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { RegionalCoverageIllustration } from '../components/RegionalCoverageIllustration';
import { DemoNotice } from '../components/DemoNotice';
import { COVERAGE_REGIONS, COVERAGE_NOTICE } from '../data/coverageLocations';

export function RegionalCoverage() {
  const [activeRegionId, setActiveRegionId] = useState(COVERAGE_REGIONS[0].id);

  return (
    <section id="regional-coverage" className="section-pad bg-[#F5EBD8]/70 border-y border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="23 / CELEBRATIONS ACROSS REGIONS"
          title="Beautiful Feasts, Wherever the Occasion Takes You."
          description="Explore illustrative regional catering coverage concepts across 22 selected Tamil Nadu locations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Static Schematic Tamil Nadu Illustration */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <RegionalCoverageIllustration
              activeRegionId={activeRegionId}
              onSelectRegion={setActiveRegionId}
            />
          </div>

          {/* Readable Location Directory Outside Illustration */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" data-aos="fade-left">
            {COVERAGE_REGIONS.map((region) => {
              const selected = region.id === activeRegionId;
              return (
                <div
                  key={region.id}
                  onClick={() => setActiveRegionId(region.id)}
                  className={`rounded-[8px] border p-5 space-y-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#FFF9ED] border-[#244B37] shadow-md'
                      : 'bg-white/90 border-[#DED5C2] hover:border-[#B89558]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DED5C2]">
                    <h3 className="font-display text-xl text-[#163628]">{region.name}</h3>
                    <MapPin className="w-4 h-4 text-[#80602B] shrink-0" aria-hidden="true" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {region.locations.map((loc) => (
                      <span
                        key={loc}
                        className="px-2.5 py-1 rounded-[4px] bg-[#E7EFDD] text-xs font-semibold text-[#163628]"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <DemoNotice variant="ivory">{COVERAGE_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
