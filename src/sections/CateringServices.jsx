import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { CelebrationLabel } from '../components/CelebrationLabel';
import { PrimaryButton } from '../components/PrimaryButton';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CATERING_SERVICES } from '../data/cateringServices';

export function CateringServices({ onSelectService }) {
  const weddingFeature = CATERING_SERVICES[0]; // 01 Traditional Wedding
  const receptionFeature = CATERING_SERVICES[1]; // 02 Reception
  const engagementFeature = CATERING_SERVICES[2]; // 03 Engagement
  const corporateFeature = CATERING_SERVICES[3]; // 04 Corporate
  const remainingServices = CATERING_SERVICES.slice(4); // 05 to 12

  return (
    <section id="catering-services" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-12 sm:space-y-16">
        <SectionHeading
          eyebrow="01 / CATERING FOR EVERY OCCASION"
          title="Whatever You Celebrate, Make It Delicious."
          description="Explore a comprehensive collection of catering concepts designed around traditional ceremonies, modern celebrations, professional gatherings and memorable shared dining experiences."
        />

        {/* Wedding Catering Panoramic Feature (Service 01) */}
        <article
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[10px] overflow-hidden border border-[#B89558] bg-[#163628] text-[#FFF9ED] shadow-xl"
          data-aos="fade-up"
        >
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px]">
            <ImageWithFallback
              src={weddingFeature.image}
              alt={weddingFeature.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <CelebrationLabel category={weddingFeature.occasionCategory} />
            </div>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-9 lg:p-11 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8BC73]">
                Signature Service {weddingFeature.number}
              </p>
              <h3 className="secondary-heading text-[#FFF9ED]">{weddingFeature.title}</h3>
              <p className="text-sm sm:text-base text-[#E7EFDD]/90 leading-relaxed">
                {weddingFeature.description}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm text-[#F5EBD8]">
                {weddingFeature.sampleInclusions.map((inc) => (
                  <li key={inc} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8BC73] shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <PrimaryButton variant="darkLight" onClick={() => onSelectService(weddingFeature)}>
                {weddingFeature.ctaLabel}
              </PrimaryButton>
            </div>
          </div>
        </article>

        {/* Two Large Signature Compositions (Services 02 & 03) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[receptionFeature, engagementFeature].map((srv, idx) => (
            <article
              key={srv.id}
              className="rounded-[10px] border border-[#DED5C2] bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#B89558] transition-colors"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={srv.image}
                    alt={srv.alt}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4">
                    <CelebrationLabel category={srv.occasionCategory} />
                  </div>
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                    Signature Service {srv.number}
                  </p>
                  <h3 className="service-title text-[#163628]">{srv.title}</h3>
                  <p className="text-sm sm:text-base text-[#6B6B5E] leading-relaxed">
                    {srv.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {srv.sampleInclusions.map((inc) => (
                      <span
                        key={inc}
                        className="px-2.5 py-1 rounded-[4px] bg-[#F5EBD8] text-xs font-medium text-[#29322B]"
                      >
                        {inc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                <PrimaryButton
                  variant={srv.id === 'wedding-reception-catering' ? 'wedding' : 'secondary'}
                  onClick={() => onSelectService(srv)}
                >
                  {srv.ctaLabel}
                </PrimaryButton>
              </div>
            </article>
          ))}
        </div>

        {/* Corporate Catering Horizontal Feature (Service 04) */}
        <article
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[10px] overflow-hidden border border-[#29322B]/30 bg-[#29322B] text-[#FFF9ED]"
          data-aos="fade-up"
        >
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between space-y-5 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <CelebrationLabel category={corporateFeature.occasionCategory} />
                <span className="text-xs uppercase tracking-[0.18em] text-[#E8BC73]">
                  Service {corporateFeature.number}
                </span>
              </div>
              <h3 className="secondary-heading text-[#FFF9ED]">{corporateFeature.title}</h3>
              <p className="text-sm sm:text-base text-[#E7EFDD]/85 leading-relaxed">
                {corporateFeature.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {corporateFeature.sampleInclusions.map((inc) => (
                  <span
                    key={inc}
                    className="px-2.5 py-1 rounded-[4px] border border-[#B89558]/40 text-xs text-[#F5EBD8]"
                  >
                    {inc}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <PrimaryButton variant="darkLight" onClick={() => onSelectService(corporateFeature)}>
                {corporateFeature.ctaLabel}
              </PrimaryButton>
            </div>
          </div>
          <div className="lg:col-span-6 min-h-[260px] order-1 lg:order-2">
            <ImageWithFallback
              src={corporateFeature.image}
              alt={corporateFeature.alt}
              className="w-full h-full object-cover"
            />
          </div>
        </article>

        {/* Supporting Compact Editorial Service Panels (Services 05 - 12) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {remainingServices.map((srv, idx) => (
            <article
              key={srv.id}
              className="rounded-[8px] border border-[#DED5C2] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B89558] transition-colors"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 70}
            >
              <div>
                <div className="aspect-[16/10] relative overflow-hidden">
                  <ImageWithFallback
                    src={srv.image}
                    alt={srv.alt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-[#10271F]/85 text-[#E8BC73] text-[11px] font-semibold">
                    {srv.number}
                  </span>
                </div>
                <div className="p-5 space-y-2.5">
                  <CelebrationLabel category={srv.occasionCategory} />
                  <h3 className="font-display text-xl text-[#163628] leading-snug pt-1">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6B5E] leading-relaxed">
                    {srv.description}
                  </p>
                  <ul className="space-y-1 text-xs text-[#29322B] pt-1">
                    {srv.sampleInclusions.slice(0, 4).map((inc) => (
                      <li key={inc}>• {inc}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 border-t border-[#DED5C2]/60">
                <button
                  type="button"
                  onClick={() => onSelectService(srv)}
                  className="inline-flex items-center justify-between w-full text-xs font-semibold text-[#244B37] hover:text-[#163628] py-1.5 cursor-pointer"
                >
                  <span>{srv.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
