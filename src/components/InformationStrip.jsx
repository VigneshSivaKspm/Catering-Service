import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import { BRAND } from '../config/brand';

export function InformationStrip() {
  return (
    <div
      className="bg-[#163628] text-[#FFF9ED] border-b border-[#B89558]/40 text-xs"
      role="region"
      aria-label="Celebration demonstration information"
    >
      <div className="content-container py-2">
        {/* Mobile Strip */}
        <div className="flex md:hidden items-center justify-center text-center gap-2">
          <span className="font-medium tracking-wide text-[#F5EBD8]">
            {BRAND.businessName} — {BRAND.tagline}
          </span>
        </div>

        {/* Desktop & Tablet Strip */}
        <div className="hidden md:flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div className="inline-flex items-center gap-2 text-[#E7EFDD]">
            <MapPin className="w-3.5 h-3.5 text-[#E8BC73] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Tamil Nadu — Catering Services Demo</span>
          </div>

          <p className="m-0 text-[#F5EBD8] tracking-[0.06em] font-medium text-center">
            Weddings • Celebrations • Corporate Events • Traditional Feasts
          </p>

          <div className="inline-flex items-center gap-4 text-[#E7EFDD]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E8BC73]" strokeWidth={1.75} aria-hidden="true" />
              <span>{BRAND.officeHours.compact}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E8BC73]" strokeWidth={1.75} aria-hidden="true" />
              <span>{BRAND.phoneDisplay}</span>
            </span>
            <span className="px-2 py-0.5 rounded-[3px] bg-[#244B37] border border-[#B89558]/50 text-[#E8BC73] text-[10px] font-semibold uppercase tracking-wider">
              Demo Notice
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
