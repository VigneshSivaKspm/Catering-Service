import React, { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DietaryLabel } from '../components/DietaryLabel';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BANANA_LEAF_COMPONENTS } from '../data/bananaLeafComponents';

export function BananaLeafExperience({ onSelectCollection }) {
  const [selectedId, setSelectedId] = useState(BANANA_LEAF_COMPONENTS[0].id);
  const selected =
    BANANA_LEAF_COMPONENTS.find((c) => c.id === selectedId) || BANANA_LEAF_COMPONENTS[0];

  return (
    <section id="banana-leaf-feast" className="section-pad bg-[#E7EFDD] border-y border-[#244B37]/20">
      <div className="content-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="04 / TRADITION ON EVERY LEAF"
            title="A Beautiful Tradition, Served With Generosity."
            description="Explore an illustrative banana-leaf dining presentation inspired by South Indian celebration meals and the cultural significance of shared hospitality."
          />
          <PrimaryButton
            href="#menu-collections"
            variant="primary"
            onClick={() => onSelectCollection && onSelectCollection('col-banana-leaf-feast')}
          >
            Discover Traditional Feast Menus
          </PrimaryButton>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Overhead Banana-Leaf Visual & Subtle SVG Annotation */}
          <div className="lg:col-span-7 space-y-5" data-aos="fade-up">
            <div className="relative rounded-[10px] overflow-hidden border border-[#B89558] bg-[#163628] shadow-xl">
              <div className="aspect-[16/11] relative">
                <ImageWithFallback
                  src="/assets/images/banana-leaf-feasts/sadhya-leaf.jpg"
                  alt="Overhead traditional South Indian banana-leaf celebration feast"
                  className="w-full h-full object-cover"
                />
                {/* Lightweight non-blocking overlay markers */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-0 pointer-events-none"
                >
                  {BANANA_LEAF_COMPONENTS.map((comp, idx) => {
                    const isCurrent = comp.id === selectedId;
                    return (
                      <span
                        key={comp.id}
                        style={{ left: `${comp.position.x}%`, top: `${comp.position.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex items-center justify-center rounded-full text-[10px] font-bold transition-all ${
                          isCurrent
                            ? 'w-7 h-7 bg-[#D58A36] text-[#10271F] ring-4 ring-[#FFF9ED] scale-110'
                            : 'w-5 h-5 bg-[#163628]/85 text-[#FFF9ED] border border-[#E8BC73]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="bg-[#163628] text-[#FFF9ED] px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-[#E8BC73]">
                  The Art of the Banana-Leaf Feast — 14 Illustrative Meal Components
                </span>
                <span className="text-[#E7EFDD]/85">
                  Serving traditions may vary by family, region and occasion.
                </span>
              </div>
            </div>

            {/* Accessible Component Buttons Outside Illustration */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#244B37] mb-3">
                Select a Meal Component to Inspect
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {BANANA_LEAF_COMPONENTS.map((comp, idx) => {
                  const active = comp.id === selectedId;
                  return (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => setSelectedId(comp.id)}
                      aria-pressed={active}
                      className={`text-left px-3 py-2.5 rounded-[5px] border text-xs sm:text-sm font-medium transition-colors min-h-[44px] cursor-pointer ${
                        active
                          ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37] shadow-xs'
                          : 'bg-[#FFF9ED] text-[#163628] border-[#B89558]/60 hover:bg-white'
                      }`}
                    >
                      <span className={`text-[10px] mr-1.5 ${active ? 'text-[#E8BC73]' : 'text-[#80602B]'}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {comp.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Selected Meal Component Detail Panel */}
          <div
            className="lg:col-span-5 rounded-[10px] border border-[#B89558] bg-[#FFF9ED] p-6 sm:p-8 shadow-lg space-y-5"
            data-aos="fade-up"
            data-aos-delay="120"
            aria-live="polite"
          >
            <div className="aspect-[16/10] rounded-[8px] overflow-hidden border border-[#DED5C2]">
              <ImageWithFallback
                src={selected.image}
                alt={`${selected.name} — traditional South Indian banana-leaf component`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                  Selected Component
                </span>
                <DietaryLabel dietary={selected.dietary} />
              </div>

              <h3 className="secondary-heading text-[#163628]">{selected.name}</h3>

              <p className="text-base text-[#29322B] leading-relaxed">{selected.description}</p>

              <div className="rounded-[6px] bg-[#F5EBD8] border border-[#DED5C2] p-4 text-xs sm:text-sm">
                <p className="text-[#80602B] font-semibold uppercase tracking-wider text-[11px] mb-1">
                  Associated Catering Menu Reference
                </p>
                <a
                  href="#menu-collections"
                  onClick={() => onSelectCollection && onSelectCollection('col-banana-leaf-feast')}
                  className="font-semibold text-[#244B37] hover:underline"
                >
                  {selected.collectionRef}
                </a>
              </div>
            </div>

            <DemoNotice variant="leaf">
              The illustrated numbering and placement do not represent the only culturally correct banana-leaf serving order. Serving sequences vary by family, region, and tradition.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
