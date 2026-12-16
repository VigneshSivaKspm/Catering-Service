import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FAQS } from '../data/faqs';

export function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <section id="faq" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="29 / YOUR CATERING QUESTIONS ANSWERED"
          title="A Little Clarity Before the Celebration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Traditional Feast Photograph */}
          <div className="lg:col-span-5 space-y-4" data-aos="fade-right">
            <InvitationBorder className="bg-white rounded-[8px]" innerClassName="p-2">
              <div className="aspect-[4/5] overflow-hidden rounded-[6px]">
                <ImageWithFallback
                  src="/assets/images/banana-leaf-feasts/sadhya-leaf.jpg"
                  alt="Traditional South Indian wedding banana-leaf feast"
                  className="w-full h-full object-cover"
                />
              </div>
            </InvitationBorder>
            <p className="text-xs text-[#6B6B5E] italic text-center">
              All answers describe the scope and boundaries of this frontend demonstration website.
            </p>
          </div>

          {/* Accessible FAQ Accordion */}
          <div className="lg:col-span-7 space-y-3" data-aos="fade-up">
            {FAQS.map((faq, idx) => {
              const isOpen = faq.id === openId;
              const panelId = `faq-panel-${faq.id}`;
              const btnId = `faq-btn-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className="rounded-[8px] border border-[#DED5C2] bg-white overflow-hidden"
                >
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F5EBD8]/50 transition-colors cursor-pointer min-h-[56px]"
                    >
                      <span className="font-display text-lg sm:text-xl text-[#163628]">
                        <span className="text-[#80602B] mr-2 text-sm font-sans font-semibold">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {faq.question}
                      </span>
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#B89558]/60 text-[#244B37] shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="px-5 pb-5 pt-1 text-sm sm:text-base text-[#29322B] leading-relaxed border-t border-[#DED5C2]/60"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
