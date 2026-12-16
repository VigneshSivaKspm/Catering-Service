import React from 'react';
import { PrimaryButton } from '../components/PrimaryButton';
import { HeritageDivider } from '../components/HeritageDivider';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRAND } from '../config/brand';

export function FinalCTA() {
  return (
    <section
      id="final-celebration-cta"
      className="relative bg-[#163628] text-[#FFF9ED] overflow-hidden"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src="/assets/images/receptions/reception-buffet.jpg"
          alt="Luxury celebration banquet and buffet setup"
          className="w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#163628]/88 via-[#163628]/80 to-[#10271F]/95"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 content-container py-20 sm:py-28 lg:py-32 text-center max-w-4xl mx-auto space-y-6">
        <p className="editorial-annotation text-[#E8BC73]">
          “Beautiful celebrations deserve unforgettable flavours.”
        </p>

        <h2 className="major-heading text-[#FFF9ED]" data-aos="fade-up">
          Let the Feast Be as
          <br />
          Beautiful as the Occasion.
        </h2>

        <p className="font-tamil-serif text-lg sm:text-xl text-[#E8BC73]" lang="ta">
          {BRAND.tamilFinalLine}
        </p>

        <div className="max-w-xs mx-auto">
          <HeritageDivider variant="dark" />
        </div>

        <p className="text-base sm:text-lg text-[#E7EFDD]/90 leading-relaxed max-w-2xl mx-auto">
          Explore traditional wedding feasts, premium reception buffets, corporate catering concepts and thoughtfully curated culinary experiences for life&apos;s meaningful celebrations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
          <PrimaryButton href="#quotation-preview" variant="darkLight">
            Plan Your Celebration Feast
          </PrimaryButton>
          <PrimaryButton href="#menu-collections" variant="darkOutline">
            Explore Our Menu Collections
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
