import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { CATERING_PROCESS_STAGES } from '../data/cateringProcess';

export function CateringProcess() {
  return (
    <section id="catering-process" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="22 / HOW CATERING PLANNING MAY WORK"
            title="Every Great Celebration Begins With a Thoughtful Plan."
            description="From Your First Idea to the Final Feast — explore eight illustrative catering planning stages from occasion discovery to event-day hospitality."
          />
          <PrimaryButton href="#quotation-preview" variant="primary">
            Explore Catering Enquiry Preview
          </PrimaryButton>
        </div>

        {/* Horizontal Invitation-Inspired Grid on Desktop / Vertical Timeline on Mobile */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATERING_PROCESS_STAGES.map((stage, idx) => (
            <li
              key={stage.number}
              className="relative rounded-[8px] border border-[#B89558]/70 bg-[#F5EBD8]/55 p-5 sm:p-6 space-y-2.5"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#B89558]/35">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#80602B]">
                  {stage.number}
                </span>
                <span className="font-display text-2xl text-[#244B37]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="font-display text-xl text-[#163628]">{stage.title}</h3>
              <p className="text-sm text-[#6B6B5E] leading-relaxed">{stage.description}</p>
            </li>
          ))}
        </ol>

        <DemoNotice variant="ivory">
          Exploring these stages on this demonstration website does not initiate, schedule, or complete any actual event-planning process.
        </DemoNotice>
      </div>
    </section>
  );
}
