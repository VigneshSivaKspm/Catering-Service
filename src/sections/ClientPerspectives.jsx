import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { DemoNotice } from '../components/DemoNotice';
import { CLIENT_PERSPECTIVES } from '../data/clientPerspectives';

export function ClientPerspectives() {
  const [index, setIndex] = useState(0);
  const current = CLIENT_PERSPECTIVES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? CLIENT_PERSPECTIVES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === CLIENT_PERSPECTIVES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="client-perspectives" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="27 / WHAT CELEBRATION HOSTS MAY VALUE"
          title="Great Feasts Begin With Great Experiences."
          description="The following fictional perspectives illustrate the types of catering experiences families and event organisers may value."
          align="center"
        />

        <div className="max-w-4xl mx-auto">
          <InvitationBorder className="bg-[#FFFDF7] rounded-[8px]" innerClassName="p-6 sm:p-10 lg:p-12 text-center space-y-6">
            <Quote className="w-9 h-9 text-[#B89558] mx-auto" strokeWidth={1.5} aria-hidden="true" />

            <div aria-live="polite" className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-[4px] bg-[#E7EFDD] text-xs font-semibold uppercase tracking-[0.16em] text-[#244B37]">
                {current.category}
              </span>

              <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#163628] leading-snug">
                “{current.quote}”
              </blockquote>

              <p className="editorial-annotation text-lg text-[#80602B]">
                — {current.author}
              </p>
            </div>

            {/* Manual Navigation Controls (No Autoplay) */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-[#DED5C2]">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous fictional perspective"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[5px] border border-[#B89558] bg-white text-[#163628] hover:bg-[#F5EBD8] cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2">
                {CLIENT_PERSPECTIVES.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View fictional perspective ${i + 1}`}
                    aria-pressed={i === index}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      i === index ? 'w-7 bg-[#244B37]' : 'w-2.5 bg-[#DED5C2] hover:bg-[#B89558]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next fictional perspective"
                className="inline-flex items-center justify-center w-11 h-11 rounded-[5px] border border-[#B89558] bg-white text-[#163628] hover:bg-[#F5EBD8] cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </InvitationBorder>
        </div>

        <DemoNotice variant="ivory" className="max-w-4xl mx-auto">
          All perspectives displayed above are fictional demonstration statements — not actual customer testimonials, Google reviews, or verified client endorsements.
        </DemoNotice>
      </div>
    </section>
  );
}
