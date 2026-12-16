import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import {
  CATERING_DIFFERENTIATORS,
  DEMONSTRATION_HIGHLIGHTS,
} from '../data/cateringDifferentiators';

export function WhyChooseLEO() {
  return (
    <section id="why-leo" className="section-pad bg-[#244B37] text-[#FFF9ED]">
      <div className="content-container space-y-12">
        <SectionHeading
          eyebrow="24 / THE LEO CATERING PHILOSOPHY"
          title="Exceptional Celebrations Are Made of Thoughtful Details."
          description="Ten illustrative pillars shaping our catering website demonstration alongside the scope of content included across this showcase."
          variant="dark"
        />

        {/* Content-Based Demonstration Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {DEMONSTRATION_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.description}
              className="rounded-[8px] border border-[#B89558]/60 bg-[#163628] p-5 text-center space-y-1.5"
              data-aos="fade-up"
              data-aos-delay={idx * 60}
            >
              <p className="font-display text-4xl sm:text-5xl text-[#E8BC73]">{item.figure}</p>
              <p className="text-xs sm:text-sm text-[#E7EFDD] leading-snug">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Ten Illustrative Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {CATERING_DIFFERENTIATORS.map((diff, idx) => (
            <article
              key={diff.number}
              className="rounded-[8px] border border-[#B89558]/40 bg-[#10271F]/70 p-5 space-y-2"
              data-aos="fade-up"
              data-aos-delay={(idx % 5) * 50}
            >
              <span className="text-xs font-bold tracking-[0.18em] text-[#E8BC73]">
                {diff.number}
              </span>
              <h3 className="font-display text-lg sm:text-xl text-[#FFF9ED] leading-snug">
                {diff.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#E7EFDD]/85 leading-relaxed">
                {diff.description}
              </p>
            </article>
          ))}
        </div>

        <DemoNotice variant="dark">
          The numbers above represent the volume of fictional concepts and menu items presented in this demonstration website — not years of experience, completed event counts, or customer satisfaction ratings.
        </DemoNotice>
      </div>
    </section>
  );
}
