import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { WEDDING_MEAL_SESSIONS } from '../data/weddingMealSessions';

export function WeddingCatering({ onSelectCollection }) {
  const [activeId, setActiveId] = useState(WEDDING_MEAL_SESSIONS[2].id);
  const activeSession =
    WEDDING_MEAL_SESSIONS.find((s) => s.id === activeId) || WEDDING_MEAL_SESSIONS[0];

  return (
    <section id="wedding-catering" className="section-pad bg-[#163628] text-[#FFF9ED]">
      <div className="content-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="03 / A CELEBRATION OF HERITAGE"
            title="A Wedding Remembered for Every Delicious Detail."
            description="Explore an elaborate South Indian wedding catering concept inspired by traditional hospitality, beautiful banana-leaf meals and the joy of welcoming family and friends."
            variant="dark"
          />
          <div className="shrink-0">
            <PrimaryButton
              href="#menu-collections"
              variant="darkLight"
              onClick={() => onSelectCollection && onSelectCollection('col-banana-leaf-feast')}
            >
              Explore Wedding Menu Collections
            </PrimaryButton>
          </div>
        </div>

        {/* Wedding Hospitality Timeline Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Five Meal Sessions Selector */}
          <div className="lg:col-span-5 space-y-3" data-aos="fade-up">
            {WEDDING_MEAL_SESSIONS.map((session) => {
              const selected = session.id === activeId;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => setActiveId(session.id)}
                  aria-pressed={selected}
                  className={`w-full text-left rounded-[8px] border p-4 sm:p-5 transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#FFF9ED] text-[#163628] border-[#E8BC73] shadow-lg'
                      : 'bg-[#10271F]/80 text-[#FFF9ED] border-[#B89558]/40 hover:border-[#E8BC73]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-xs font-semibold uppercase tracking-[0.16em] ${
                        selected ? 'text-[#80602B]' : 'text-[#E8BC73]'
                      }`}
                    >
                      {session.number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] ${
                        selected ? 'text-[#6B6B5E]' : 'text-[#E7EFDD]/80'
                      }`}
                    >
                      <Clock className="w-3 h-3" /> {session.sampleTiming}
                    </span>
                  </div>
                  <h3 className="font-display text-xl">{session.title}</h3>
                </button>
              );
            })}
          </div>

          {/* Selected Session Details & Photography */}
          <div
            className="lg:col-span-7 rounded-[10px] border border-[#B89558] bg-[#FFF9ED] text-[#29322B] overflow-hidden shadow-2xl"
            data-aos="fade-up"
            data-aos-delay="120"
          >
            <div className="aspect-[16/9] overflow-hidden relative">
              <ImageWithFallback
                src={activeSession.image}
                alt={activeSession.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-[4px] bg-[#10271F]/90 text-[#E8BC73] text-xs font-semibold uppercase tracking-wider">
                The Traditional Wedding Feast • {activeSession.number}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="secondary-heading text-[#163628]">{activeSession.title}</h3>
                <p className="mt-2 text-sm sm:text-base text-[#6B6B5E] leading-relaxed">
                  {activeSession.summary}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B] mb-3">
                  Illustrative Session Menu Highlights
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeSession.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-[4px] bg-[#F5EBD8] border border-[#DED5C2] text-xs sm:text-sm font-medium text-[#163628]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <DemoNotice variant="dark">
          All wedding menus and service arrangements are illustrative. Actual event requirements, guest numbers, traditions, staffing, service timings and menu availability must be confirmed with a real catering provider.
        </DemoNotice>
      </div>
    </section>
  );
}
