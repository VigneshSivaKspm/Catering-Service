import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRAND } from '../config/brand';

const CORE_VALUES = [
  'Culinary Heritage',
  'Thoughtful Menu Planning',
  'Guest Hospitality',
  'Respect for Ingredients',
  'Celebration Culture',
  'Professional Organisation',
  'Culinary Creativity',
  'Responsible Food Awareness',
];

export function CateringStory() {
  return (
    <section id="our-story" className="section-pad bg-[#F5EBD8]/70 border-y border-[#DED5C2]">
      <div className="content-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Photography Stack */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-right">
            <InvitationBorder className="bg-white rounded-[6px]" innerClassName="p-2">
              <div className="aspect-[4/3] overflow-hidden rounded-[4px]">
                <ImageWithFallback
                  src="/assets/images/weddings/wedding-feast.jpg"
                  alt="Traditional South Indian event food preparation and banana-leaf feast"
                  className="w-full h-full object-cover"
                />
              </div>
            </InvitationBorder>

            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#B89558]">
                <ImageWithFallback
                  src="/assets/images/kitchen/commercial-kitchen.jpg"
                  alt="Clean culinary preparation environment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-[6px] overflow-hidden border border-[#B89558]">
                <ImageWithFallback
                  src="/assets/images/banana-leaf-feasts/aviyal.jpg"
                  alt="Traditional vegetable meal detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="02 / OUR CULINARY PHILOSOPHY"
              title={
                <>
                  Serving More Than Food.
                  <br />
                  Creating Moments of Togetherness.
                </>
              }
            />

            <blockquote className="border-l-2 border-[#B89558] pl-4 py-1">
              <p className="font-tamil-serif text-lg sm:text-xl text-[#244B37]" lang="ta">
                “{BRAND.tamilStoryQuote}”
              </p>
            </blockquote>

            <div className="space-y-4 text-base text-[#29322B] leading-relaxed">
              <p>
                LEO Catering Services represents a celebration-focused culinary hospitality brand inspired by the rich food traditions of Tamil Nadu and the creativity of contemporary event catering.
              </p>
              <p>
                From intimate family gatherings to grand wedding feasts and professional corporate events, our fictional catering philosophy celebrates the importance of bringing people together through thoughtfully prepared food.
              </p>
              <p>
                Our demonstration experience combines regional culinary inspiration, carefully curated menus, elegant food presentation and meaningful guest hospitality.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-[8px] border border-[#B89558]/60 bg-[#FFF9ED] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B] mb-2">
                  Mission
                </p>
                <p className="text-sm text-[#29322B] leading-relaxed">
                  To showcase catering experiences that celebrate meaningful occasions through regional flavours, thoughtful culinary presentation and welcoming hospitality.
                </p>
              </div>
              <div className="rounded-[8px] border border-[#B89558]/60 bg-[#FFF9ED] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B] mb-2">
                  Vision
                </p>
                <p className="text-sm text-[#29322B] leading-relaxed">
                  To represent a contemporary catering brand where traditional food culture, creative event dining and professional hospitality come together.
                </p>
              </div>
            </div>

            {/* Eight Core Values */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#163628] mb-3">
                Eight Core Catering Values
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CORE_VALUES.map((val, idx) => (
                  <div
                    key={val}
                    className="rounded-[5px] border border-[#DED5C2] bg-white px-3 py-2.5 text-xs font-semibold text-[#163628]"
                  >
                    <span className="block text-[10px] text-[#80602B] mb-0.5">0{idx + 1}</span>
                    <span>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
