import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MEAL_SESSIONS } from '../data/mealSessions';
import { SIGNATURE_MENUS } from '../data/signatureMenus';

export function MealSessionCatering({ onSelectCollection }) {
  const [selectedId, setSelectedId] = useState(MEAL_SESSIONS[0].id);
  const current = MEAL_SESSIONS.find((s) => s.id === selectedId) || MEAL_SESSIONS[0];
  const suggestedCol = SIGNATURE_MENUS.find((c) => c.id === current.suggestedCollectionId);

  return (
    <section id="meal-sessions" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="12 / CATERING THROUGHOUT YOUR CELEBRATION"
          title="One Occasion. Many Delicious Moments."
          description="From the First Welcome to the Final Sweet — switch between four illustrative meal periods to see how celebratory menus flow across an event day."
        />

        {/* Meal Session Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {MEAL_SESSIONS.map((session) => {
            const active = session.id === selectedId;
            return (
              <button
                key={session.id}
                type="button"
                onClick={() => setSelectedId(session.id)}
                aria-pressed={active}
                className={`text-left p-4 rounded-[6px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                    : 'bg-[#F5EBD8]/60 text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
                }`}
              >
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-wider ${
                    active ? 'text-[#E8BC73]' : 'text-[#80602B]'
                  }`}
                >
                  {session.number}
                </span>
                <span className="font-display text-lg block mt-0.5">{session.title}</span>
                <span
                  className={`inline-flex items-center gap-1 text-xs mt-1 ${
                    active ? 'text-[#E7EFDD]' : 'text-[#6B6B5E]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" /> {session.samplePeriod}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Meal Period Panel */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[10px] border border-[#B89558] bg-white overflow-hidden shadow-md"
          aria-live="polite"
        >
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto">
            <ImageWithFallback
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                {current.number} • {current.samplePeriod}
              </span>
              <span className="px-2.5 py-1 rounded-[4px] bg-[#E7EFDD] text-xs font-semibold text-[#244B37]">
                {current.visualDirection}
              </span>
            </div>

            <h3 className="secondary-heading text-[#163628]">{current.title}</h3>

            <p className="text-sm text-[#6B6B5E]">
              <strong className="text-[#163628]">Sample Serving Format:</strong> {current.servingFormat}
            </p>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-2.5">
                Menu Inspiration Highlights
              </p>
              <div className="flex flex-wrap gap-2">
                {current.menuInspiration.map((dish) => (
                  <span
                    key={dish}
                    className="px-3 py-1.5 rounded-[4px] bg-[#F5EBD8] border border-[#DED5C2] text-xs sm:text-sm font-medium text-[#163628]"
                  >
                    {dish}
                  </span>
                ))}
              </div>
            </div>

            {suggestedCol && (
              <div className="pt-2">
                <a
                  href="#menu-collections"
                  onClick={() => onSelectCollection && onSelectCollection(suggestedCol.id)}
                  className="text-sm font-semibold text-[#244B37] underline decoration-[#B89558] hover:text-[#163628]"
                >
                  Suggested Collection: {suggestedCol.title} →
                </a>
              </div>
            )}
          </div>
        </div>

        <DemoNotice variant="ivory">
          Meal periods and sample timings are fictional examples only, not operating hours, confirmed catering schedules, or real event scheduling.
        </DemoNotice>
      </div>
    </section>
  );
}
