import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { CateringTeamPortrait } from '../components/CateringTeamPortrait';
import { DemoNotice } from '../components/DemoNotice';
import {
  EXECUTIVE_CULINARY_DIRECTOR,
  CATERING_TEAM,
  TEAM_NOTICE,
} from '../data/cateringTeam';

export function CateringProfessionals() {
  return (
    <section id="catering-team" className="section-pad bg-[#163628] text-[#FFF9ED]">
      <div className="content-container space-y-12">
        <SectionHeading
          eyebrow="20 / THE PEOPLE BEHIND THE FEAST"
          title="Passion in the Kitchen. Care in Every Detail."
          description="Meet the fictional culinary and hospitality personas representing the creative direction and event planning roles of LEO Catering Services."
          variant="dark"
        />

        {/* Dominant Executive Culinary Director Feature */}
        <article
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[10px] border border-[#B89558] bg-[#10271F] p-6 sm:p-9 lg:p-10 shadow-xl"
          data-aos="fade-up"
        >
          <div className="lg:col-span-4">
            <CateringTeamPortrait
              name={EXECUTIVE_CULINARY_DIRECTOR.name}
              role={EXECUTIVE_CULINARY_DIRECTOR.role}
              size="lg"
            />
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8BC73]">
                {EXECUTIVE_CULINARY_DIRECTOR.role}
              </span>
              <h3 className="major-heading text-[#FFF9ED] mt-1">
                {EXECUTIVE_CULINARY_DIRECTOR.name}
              </h3>
            </div>

            <blockquote className="editorial-annotation text-[#F5EBD8] border-l-2 border-[#E8BC73] pl-5 py-1">
              “{EXECUTIVE_CULINARY_DIRECTOR.message}”
            </blockquote>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-2.5">
                Culinary Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {EXECUTIVE_CULINARY_DIRECTOR.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-[4px] bg-[#244B37] border border-[#B89558]/50 text-xs sm:text-sm text-[#FFF9ED]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Supporting Team Grid (7 Fictional Coordinators) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATERING_TEAM.map((member, idx) => (
            <article
              key={member.id}
              className="rounded-[8px] border border-[#B89558]/50 bg-[#10271F]/90 p-5 flex flex-col justify-between space-y-4"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <div className="space-y-4">
                <CateringTeamPortrait name={member.name} role={member.role} size="md" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8BC73]">
                    {member.number} • {member.role}
                  </span>
                  <h3 className="font-display text-xl text-[#FFF9ED] mt-1">{member.name}</h3>
                </div>
                <ul className="space-y-1 text-xs text-[#E7EFDD]/85">
                  {member.focus.map((f) => (
                    <li key={f}>• {f}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice variant="dark">{TEAM_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
