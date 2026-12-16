import React from 'react';
import { BrandLogo } from './BrandLogo';
import { KolamDecoration } from './KolamDecoration';
import { DeveloperCredit } from './DeveloperCredit';
import { BRAND } from '../config/brand';

export function Footer({ onOpenInfoDialog }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#10271F] text-[#FFF9ED] relative overflow-hidden">
      {/* Traditional textile-inspired border above the footer */}
      <div className="textile-border-top" aria-hidden="true" />

      <div className="content-container pt-16 sm:pt-24 pb-12 relative">
        {/* Top Footer Statement */}
        <div className="relative text-center max-w-4xl mx-auto pb-14 border-b border-[#B89558]/30">
          <div className="flex justify-center mb-4">
            <KolamDecoration className="w-16 h-16 text-[#E8BC73]" opacity={0.75} />
          </div>
          <h2 className="major-heading text-[#FFF9ED]">
            Celebrate Beautifully.
            <br />
            Feast Memorably.
          </h2>
          <p className="mt-4 editorial-annotation text-[#E8BC73]">
            “{BRAND.tagline}”
          </p>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-[#B89558]/25">
          {/* Brand Information */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" size="footer" showTagline={true} />
            <p className="text-sm text-[#E7EFDD]/85 leading-relaxed max-w-sm">
              A premium catering services website demonstration celebrating traditional South Indian feasts, contemporary event dining, thoughtful culinary presentation and meaningful celebration hospitality.
            </p>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-2">
                Social Media (Demonstration Placeholders)
              </p>
              <div className="flex flex-wrap gap-2">
                {['Instagram', 'Facebook', 'YouTube', 'LinkedIn'].map((platform) => (
                  <span
                    key={platform}
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] border border-[#B89558]/40 bg-[#163628] text-xs text-[#F5EBD8]"
                  >
                    {platform} — Demo
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E7EFDD]/85">
              {[
                ['Home', '#top'],
                ['Our Story', '#our-story'],
                ['Catering Services', '#catering-services'],
                ['Wedding Catering', '#wedding-catering'],
                ['Menu Collections', '#menu-collections'],
                ['Catering Packages', '#catering-packages'],
                ['Event Portfolio', '#event-portfolio'],
                ['Gallery', '#grand-feast-gallery'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="hover:text-[#E8BC73] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Catering Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-4">
              Catering Services
            </h3>
            <ul className="space-y-2 text-sm text-[#E7EFDD]/85">
              {[
                'Traditional Wedding Catering',
                'Wedding Reception Catering',
                'Engagement Catering',
                'Corporate Catering',
                'Vegetarian Catering',
                'Non-Vegetarian Catering',
                'Birthday Catering',
                'Housewarming Catering',
                'Religious and Cultural Catering',
                'Outdoor Catering',
                'Institutional Catering',
                'Premium Private Dining',
              ].map((service) => (
                <li key={service}>
                  <a href="#catering-services" className="hover:text-[#E8BC73] transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Catering Resources & Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-4">
                Catering Resources
              </h3>
              <ul className="space-y-2 text-sm text-[#E7EFDD]/85">
                {[
                  ['Banana-Leaf Feast Experience', '#banana-leaf-feast'],
                  ['Complete Menu Library', '#complete-menu-library'],
                  ['Signature Menu Collections', '#menu-collections'],
                  ['Live Food Counter Concepts', '#live-counters'],
                  ['Event Menu Inspiration Builder', '#menu-inspiration-builder'],
                  ['Catering Budget Preview', '#budget-preview'],
                  ['Catering Process', '#catering-process'],
                  ['Dietary Information', '#food-hygiene-dietary'],
                  ['Frequently Asked Questions', '#faq'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-[#E8BC73] transition-colors">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 border-t border-[#B89558]/25 text-sm text-[#E7EFDD]/85 space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-2">
                Contact Information (Demo)
              </h3>
              <p>{BRAND.location.fullDisplay}</p>
              <p>{BRAND.phoneDisplay}</p>
              <p>{BRAND.emails.general}</p>
              <p>{BRAND.emails.weddings}</p>
              <p className="text-xs text-[#E8BC73]">{BRAND.officeHours.compact}</p>
            </div>
          </div>
        </div>

        {/* Mandatory Disclaimers */}
        <div className="py-8 space-y-3 border-b border-[#B89558]/25 text-xs text-[#E7EFDD]/80 leading-relaxed">
          <p>{BRAND.demonstrationStatus.footerDisclaimer}</p>
          <p>{BRAND.demonstrationStatus.dietaryDisclaimer}</p>
        </div>

        {/* Footer Legal Row */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#E7EFDD]/80">
          <p>© {currentYear} {BRAND.businessName}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenInfoDialog('privacy')}
              className="underline decoration-[#B89558]/60 hover:text-[#E8BC73] cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoDialog('terms')}
              className="underline decoration-[#B89558]/60 hover:text-[#E8BC73] cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoDialog('pricing')}
              className="underline decoration-[#B89558]/60 hover:text-[#E8BC73] cursor-pointer"
            >
              Catering Pricing Disclaimer
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoDialog('dietary')}
              className="underline decoration-[#B89558]/60 hover:text-[#E8BC73] cursor-pointer"
            >
              Food and Dietary Information Disclaimer
            </button>
            <span className="px-2 py-0.5 rounded-[3px] border border-[#B89558]/50 text-[#E8BC73]">
              Demonstration Website
            </span>
          </div>
        </div>
      </div>

      {/* Mandatory Non-Negotiable Legendary One Developer Attribution */}
      <DeveloperCredit />
    </footer>
  );
}
