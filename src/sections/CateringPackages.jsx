import React from 'react';
import { Check } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CATERING_PACKAGES, PRICING_DISCLAIMER } from '../data/cateringPackages';
import { formatIndianRupee } from '../utils/formatPrice';

export function CateringPackages({ onSelectPackageForPreview }) {
  const featuredRoyal = CATERING_PACKAGES.find((p) => p.id === 'pkg-royal-reception');
  const otherPackages = CATERING_PACKAGES.filter((p) => p.id !== 'pkg-royal-reception');

  return (
    <section id="catering-packages" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-12">
        <SectionHeading
          eyebrow="14 / EXPLORE CATERING PACKAGE CONCEPTS"
          title="Beautiful Experiences for Different Occasions."
          description="Feasts for Every Celebration — all prices below are fictional per-person demonstration examples designed to illustrate package scope."
        />

        {/* Prominent Royal Reception Buffet Composition */}
        {featuredRoyal && (
          <InvitationBorder
            className="bg-[#63272D] text-[#FFF9ED] rounded-[8px]"
            innerClassName="overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 min-h-[280px]">
                <ImageWithFallback
                  src={featuredRoyal.image}
                  alt={featuredRoyal.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8BC73]">
                    {featuredRoyal.number} • Signature Reception Showcase
                  </span>
                  <h3 className="secondary-heading text-[#FFF9ED]">{featuredRoyal.title}</h3>
                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="package-price text-[#E8BC73]">
                      {formatIndianRupee(featuredRoyal.perPersonRate)}
                    </span>
                    <span className="text-sm text-[#F3E3DF]">
                      {featuredRoyal.pricingBasis} (Illustrative Sample Rate)
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#E7EFDD]">
                    <strong>Service format:</strong> {featuredRoyal.serviceFormat}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm text-[#FFF9ED]">
                    {featuredRoyal.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#E8BC73] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <PrimaryButton
                    href="#budget-preview"
                    variant="darkLight"
                    onClick={() => onSelectPackageForPreview && onSelectPackageForPreview(featuredRoyal.id)}
                  >
                    {featuredRoyal.ctaLabel}
                  </PrimaryButton>
                </div>
              </div>
            </div>
          </InvitationBorder>
        )}

        {/* Five Other Package Concepts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherPackages.map((pkg, idx) => (
            <article
              key={pkg.id}
              className="rounded-[8px] border border-[#B89558]/70 bg-white overflow-hidden flex flex-col justify-between shadow-sm"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden">
                  <ImageWithFallback
                    src={pkg.image}
                    alt={pkg.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                      {pkg.number}
                    </p>
                    <h3 className="font-display text-2xl text-[#163628] mt-0.5">{pkg.title}</h3>
                  </div>

                  <div className="py-3 border-y border-[#DED5C2]">
                    {pkg.perPersonRate !== null ? (
                      <div className="flex items-baseline gap-2">
                        <span className="package-price text-[#244B37]">
                          {formatIndianRupee(pkg.perPersonRate)}
                        </span>
                        <span className="text-xs sm:text-sm text-[#6B6B5E]">
                          {pkg.pricingBasis} (Sample)
                        </span>
                      </div>
                    ) : (
                      <p className="font-display text-xl sm:text-2xl text-[#63272D]">
                        {pkg.pricingBasis}
                      </p>
                    )}
                  </div>

                  <p className="text-xs text-[#6B6B5E]">
                    <strong className="text-[#163628]">Service format:</strong> {pkg.serviceFormat}
                  </p>

                  {pkg.sampleEventTypes && (
                    <div className="flex flex-wrap gap-1.5">
                      {pkg.sampleEventTypes.map((evt) => (
                        <span
                          key={evt}
                          className="px-2 py-0.5 rounded-[3px] bg-[#F5EBD8] text-[11px] font-medium text-[#80602B]"
                        >
                          {evt}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="space-y-1.5 text-sm text-[#29322B]">
                    {pkg.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#244B37] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <PrimaryButton
                  href={pkg.perPersonRate === null ? '#quotation-preview' : '#budget-preview'}
                  variant="secondary"
                  className="w-full"
                  onClick={() => onSelectPackageForPreview && onSelectPackageForPreview(pkg.id)}
                >
                  {pkg.ctaLabel}
                </PrimaryButton>
              </div>
            </article>
          ))}
        </div>

        <DemoNotice variant="ivory">{PRICING_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
