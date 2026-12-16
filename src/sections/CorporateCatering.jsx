import React from 'react';
import { BriefcaseBusiness, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CORPORATE_SERVICES, ILLUSTRATIVE_CORPORATE_MENU } from '../data/corporateServices';

export function CorporateCatering() {
  return (
    <section id="corporate-catering" className="section-pad bg-[#29322B] text-[#FFF9ED]">
      <div className="content-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="06 / PROFESSIONAL EVENT HOSPITALITY"
              title="Business Events Deserve Thoughtful Dining."
              description="Explore catering concepts designed around professional schedules, group dining, conference refreshments and organised meal arrangements."
              variant="dark"
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4" data-aos="fade-up">
            <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#B89558]/50">
              <ImageWithFallback
                src="/assets/images/corporate/corporate-buffet.jpg"
                alt="Contemporary corporate conference buffet arrangement"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#B89558]/50">
              <ImageWithFallback
                src="/assets/images/corporate/executive-dining.jpg"
                alt="Executive dining table presentation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Eight Corporate Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORPORATE_SERVICES.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-[6px] border border-[#FFF9ED]/15 bg-[#1e2620] p-5 space-y-2.5"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <span className="text-xs font-semibold tracking-[0.18em] text-[#E8BC73]">
                {item.number}
              </span>
              <h3 className="font-display text-xl text-[#FFF9ED]">{item.title}</h3>
              <p className="text-sm text-[#E7EFDD]/80 leading-relaxed">{item.description}</p>
              <p className="text-xs text-[#E8BC73]/90 pt-1 border-t border-[#FFF9ED]/10">
                {item.format}
              </p>
            </div>
          ))}
        </div>

        {/* Illustrative Corporate Menu Example */}
        <div className="rounded-[8px] border border-[#B89558]/60 bg-[#FFF9ED] text-[#29322B] p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#244B37]">
                <BriefcaseBusiness className="w-4 h-4" />
                <span>Illustrative Corporate Menu Structure</span>
              </div>
              <h3 className="secondary-heading text-[#163628]">
                Sample Executive Conference Lunch Format
              </h3>
              <p className="text-sm text-[#6B6B5E] leading-relaxed">
                A structured demonstration layout designed for smooth conference intervals without unnecessary complexity.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ILLUSTRATIVE_CORPORATE_MENU.map((course) => (
                <div
                  key={course}
                  className="flex items-center gap-2.5 rounded-[5px] border border-[#DED5C2] bg-white px-4 py-3 text-sm font-medium text-[#163628]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#244B37] shrink-0" strokeWidth={1.75} />
                  <span>{course}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <DemoNotice variant="dark">
          Corporate and institutional catering examples do not represent verified corporate partnerships, client logos, or active service agreements with any company, school, or organisation.
        </DemoNotice>
      </div>
    </section>
  );
}
