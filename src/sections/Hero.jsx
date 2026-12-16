import React from 'react';
import { Sparkles, Utensils, Flame, Award } from 'lucide-react';
import { PrimaryButton } from '../components/PrimaryButton';
import { InvitationBorder } from '../components/InvitationBorder';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRAND } from '../config/brand';

const HERO_CAPABILITIES = [
  { label: 'Traditional Wedding Feasts', icon: Utensils },
  { label: 'Multi-Cuisine Event Menus', icon: Sparkles },
  { label: 'Live Food Counter Concepts', icon: Flame },
  { label: 'Professional Event Hospitality', icon: Award },
];

export function Hero() {
  return (
    <section id="top" className="relative bg-[#10271F] text-[#FFF9ED] overflow-hidden">
      {/* Grand Celebration Canvas — Panoramic Banquet Background */}
      <div className="relative min-h-[780px] lg:min-h-[860px] flex flex-col justify-between">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="/assets/images/hero/grand-banquet.jpg"
            alt="Panoramic South Indian celebration banquet and catering table setup"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#10271F]/92 via-[#10271F]/65 to-[#10271F]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#10271F] via-transparent to-[#10271F]/50"
            aria-hidden="true"
          />
        </div>

        {/* Main Hero Composition */}
        <div className="relative z-10 content-container pt-10 sm:pt-14 lg:pt-16 pb-10 flex-1 flex items-end">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end w-full">
            {/* Overlapping Invitation-Inspired Silk Ivory Headline Panel */}
            <div className="lg:col-span-7" data-aos="fade-up" data-aos-duration="900">
              <InvitationBorder className="bg-[#FFF9ED]/97 text-[#29322B] shadow-2xl rounded-[4px]">
                <div className="p-6 sm:p-9 lg:p-11 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#80602B]">
                      THE ART OF CELEBRATION CATERING
                    </p>
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-[#E7EFDD] border border-[#244B37]/25 text-[11px] font-semibold text-[#244B37]">
                      {BRAND.demonstrationStatus.badge}
                    </span>
                  </div>

                  <h1 className="hero-headline text-[#163628]">
                    <span className="block">Grand Occasions.</span>
                    <span className="block text-[#244B37]">Beautiful Feasts.</span>
                    <span className="block text-[#63272D]">Unforgettable Moments.</span>
                  </h1>

                  <p className="font-tamil-serif text-base sm:text-lg text-[#80602B]" lang="ta">
                    {BRAND.tamilHeroLine}
                  </p>

                  <p className="text-base sm:text-[17px] text-[#29322B] leading-relaxed max-w-2xl">
                    From traditional wedding feasts and elegant reception buffets to corporate gatherings and intimate celebrations, discover catering experiences inspired by regional flavours, thoughtful presentation and warm hospitality.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <PrimaryButton href="#catering-services" variant="primary">
                      Explore Catering Services
                    </PrimaryButton>
                    <PrimaryButton href="#quotation-preview" variant="secondary">
                      Preview Catering Quote
                    </PrimaryButton>
                  </div>

                  <p className="text-xs text-[#6B6B5E] pt-1 border-t border-[#DED5C2]">
                    {BRAND.businessName} — {BRAND.demonstrationStatus.shortNotice}
                  </p>
                </div>
              </InvitationBorder>
            </div>

            {/* Three Overlapping Supporting Food Details */}
            <div className="lg:col-span-5 grid grid-cols-3 lg:grid-cols-12 gap-3 sm:gap-4 items-end">
              <div
                className="col-span-1 lg:col-span-7 aspect-[4/3] lg:aspect-[5/4] rounded-[6px] overflow-hidden border border-[#B89558] shadow-xl bg-[#163628]"
                data-aos="fade-up"
                data-aos-delay="120"
              >
                <ImageWithFallback
                  src="/assets/images/banana-leaf-feasts/sadhya-leaf.jpg"
                  alt="Traditional South Indian banana-leaf wedding meal"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="col-span-1 lg:col-span-5 aspect-[4/3] lg:aspect-[4/5] rounded-[6px] overflow-hidden border border-[#B89558] shadow-xl bg-[#163628]"
                data-aos="fade-up"
                data-aos-delay="220"
              >
                <ImageWithFallback
                  src="/assets/images/receptions/reception-buffet.jpg"
                  alt="Multi-cuisine reception buffet presentation"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="col-span-1 lg:col-span-10 lg:col-start-2 aspect-[4/3] lg:aspect-[16/7] rounded-[6px] overflow-hidden border border-[#B89558] shadow-xl bg-[#163628]"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <ImageWithFallback
                  src="/assets/images/desserts/indian-sweets.jpg"
                  alt="Traditional Indian celebration sweets and live counter display"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Capability Ribbon */}
        <div className="relative z-10 border-t border-[#B89558]/40 bg-[#163628]/92 backdrop-blur-xs">
          <div className="content-container py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HERO_CAPABILITIES.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 text-[#FFF9ED]">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[5px] bg-[#244B37] border border-[#B89558]/60 text-[#E8BC73] shrink-0">
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium tracking-wide">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
