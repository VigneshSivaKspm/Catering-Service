import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { BRAND } from '../config/brand';

export function Contact() {
  return (
    <section id="contact" className="section-pad bg-[#F5EBD8]/70 border-t border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="30 / LET'S TALK CELEBRATIONS"
          title="Every Memorable Feast Begins With a Conversation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Hospitality Contact Placeholders */}
          <div className="lg:col-span-6 rounded-[10px] border border-[#B89558] bg-[#FFF9ED] p-6 sm:p-8 space-y-6" data-aos="fade-right">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#244B37] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B]">
                    Sample Business Location
                  </p>
                  <p className="font-display text-xl text-[#163628]">{BRAND.businessName}</p>
                  <p className="text-sm text-[#29322B]">{BRAND.location.fullDisplay}</p>
                  <p className="text-xs text-[#6B6B5E] italic mt-0.5">{BRAND.location.addressNotice}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#244B37] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B]">
                    Telephone (Placeholder)
                  </p>
                  <p className="text-base font-medium text-[#163628]">{BRAND.phoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#244B37] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 text-sm text-[#29322B]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B]">
                    Sample Enquiry Emails (Non-Operational Placeholders)
                  </p>
                  <p>General Enquiry: <span className="font-medium text-[#163628]">{BRAND.emails.general}</span></p>
                  <p>Wedding Catering: <span className="font-medium text-[#163628]">{BRAND.emails.weddings}</span></p>
                  <p>Corporate Catering: <span className="font-medium text-[#163628]">{BRAND.emails.corporate}</span></p>
                  <p>Celebration Catering: <span className="font-medium text-[#163628]">{BRAND.emails.events}</span></p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#244B37] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B]">
                    Sample Enquiry Office Hours
                  </p>
                  <p className="text-sm font-medium text-[#163628]">
                    {BRAND.officeHours.days}: {BRAND.officeHours.hours}
                  </p>
                  <p className="text-xs text-[#6B6B5E] mt-0.5">{BRAND.officeHours.notice}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-[#DED5C2]">
              <PrimaryButton href="#quotation-preview" variant="primary">
                Open Quotation Enquiry Preview
              </PrimaryButton>
              <PrimaryButton href="#catering-services" variant="secondary">
                Browse Catering Services
              </PrimaryButton>
            </div>

            <DemoNotice variant="leaf">
              Contact placeholders above do not establish active telephone lines, working email routing, or verified street directions.
            </DemoNotice>
          </div>

          {/* Right Banquet & Regional Imagery */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-left">
            <div className="aspect-[16/10] rounded-[10px] overflow-hidden border border-[#B89558] shadow-md">
              <ImageWithFallback
                src="/assets/images/hospitality/private-dining.jpg"
                alt="Warm event hospitality dining table presentation"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-[8px] overflow-hidden border border-[#B89558]/70">
                <ImageWithFallback
                  src="/assets/images/hospitality/brass-vessels.jpg"
                  alt="Traditional brass culinary presentation detail"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[8px] border border-[#B89558] bg-[#163628] text-[#FFF9ED] p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73]">
                    Regional Coverage Concept
                  </p>
                  <h3 className="font-display text-xl text-[#FFF9ED] mt-1">
                    Tamil Nadu Celebrations
                  </h3>
                  <p className="text-xs text-[#E7EFDD]/85 mt-2 leading-relaxed">
                    Illustrative service showcase spanning Coimbatore, Chennai, Madurai, Trichy, Salem, Erode, Tiruppur, and neighbouring districts.
                  </p>
                </div>
                <a
                  href="#regional-coverage"
                  className="text-xs font-semibold text-[#E8BC73] hover:underline mt-3 inline-block"
                >
                  View Regional Coverage Map →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
