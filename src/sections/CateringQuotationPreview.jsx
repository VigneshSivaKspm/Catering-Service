import React, { useEffect, useState } from 'react';
import { RotateCcw, ShieldAlert } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  ENQUIRY_EVENT_TYPES,
  ENQUIRY_EVENT_PERIODS,
  ENQUIRY_LOCATIONS,
  ENQUIRY_GUEST_COUNTS,
  ENQUIRY_MEAL_SESSIONS,
  ENQUIRY_CULINARY_PREFERENCES,
  ENQUIRY_SERVICE_STYLES,
  ENQUIRY_LIVE_COUNTERS,
  ENQUIRY_ADDITIONAL_PREFERENCES,
  ENQUIRY_BUDGET_RANGES,
} from '../data/enquiryOptions';
import { SIGNATURE_MENUS } from '../data/signatureMenus';
import { CATERING_PACKAGES } from '../data/cateringPackages';

const INITIAL_PREFS = {
  eventType: ENQUIRY_EVENT_TYPES[0],
  eventPeriod: ENQUIRY_EVENT_PERIODS[0],
  location: ENQUIRY_LOCATIONS[0],
  guestCount: ENQUIRY_GUEST_COUNTS[3],
  mealSession: ENQUIRY_MEAL_SESSIONS[1],
  culinaryPreference: ENQUIRY_CULINARY_PREFERENCES[0],
  serviceStyle: ENQUIRY_SERVICE_STYLES[0],
  menuCollection: SIGNATURE_MENUS[1].id,
  packageInterest: CATERING_PACKAGES[1].id,
  liveCounterInterest: ENQUIRY_LIVE_COUNTERS[0],
  additionalPreferences: ['Welcome Beverage Presentation'],
  budgetRange: ENQUIRY_BUDGET_RANGES[2],
};

export function CateringQuotationPreview({ externalPreferences }) {
  const [prefs, setPrefs] = useState(INITIAL_PREFS);
  const [previewShown, setPreviewShown] = useState(false);

  useEffect(() => {
    if (!externalPreferences) return;
    setPrefs((prev) => ({
      ...prev,
      ...(externalPreferences.eventType ? { eventType: externalPreferences.eventType } : {}),
      ...(externalPreferences.guestCount ? { guestCount: externalPreferences.guestCount } : {}),
      ...(externalPreferences.menuCollection ? { menuCollection: externalPreferences.menuCollection } : {}),
      ...(externalPreferences.packageInterest ? { packageInterest: externalPreferences.packageInterest } : {}),
    }));
  }, [externalPreferences]);

  const toggleAdditional = (label) => {
    setPrefs((prev) => {
      const exists = prev.additionalPreferences.includes(label);
      return {
        ...prev,
        additionalPreferences: exists
          ? prev.additionalPreferences.filter((x) => x !== label)
          : [...prev.additionalPreferences, label],
      };
    });
  };

  const handleReset = () => {
    setPrefs(INITIAL_PREFS);
    setPreviewShown(false);
  };

  const selectedCollectionObj = SIGNATURE_MENUS.find((c) => c.id === prefs.menuCollection);
  const selectedPackageObj = CATERING_PACKAGES.find((p) => p.id === prefs.packageInterest);

  return (
    <section id="quotation-preview" className="section-pad bg-[#F5EBD8]/75 border-y border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="28 / EXPLORE YOUR CATERING REQUIREMENTS"
          title="Your Occasion. Your Menu. Your Beautiful Feast."
          description="Let's Imagine Your Celebration Feast — preview how a professional catering enquiry interface may help families and event organisers explore menu preferences, guest numbers and occasion-specific hospitality requirements."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel — Luxury Event Composition */}
          <div className="lg:col-span-5 space-y-5" data-aos="fade-right">
            <InvitationBorder className="bg-[#163628] text-[#FFF9ED] rounded-[8px]" innerClassName="p-5 sm:p-6 space-y-5">
              <div className="aspect-[16/10] rounded-[6px] overflow-hidden border border-[#B89558]">
                <ImageWithFallback
                  src="/assets/images/hero/grand-banquet.jpg"
                  alt="Grand celebration wedding banquet hall setup"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] rounded-[5px] overflow-hidden border border-[#B89558]/60">
                  <ImageWithFallback
                    src="/assets/images/banana-leaf-feasts/sadhya-leaf.jpg"
                    alt="Traditional banana-leaf feast presentation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] rounded-[5px] overflow-hidden border border-[#B89558]/60">
                  <ImageWithFallback
                    src="/assets/images/receptions/reception-buffet.jpg"
                    alt="Elegant reception buffet station"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  ['01 — Discover Your Occasion', 'Identify celebration type, sample scale, and regional location context.'],
                  ['02 — Explore Your Menu Preferences', 'Match vegetarian, non-vegetarian, or multi-cuisine collections.'],
                  ['03 — Understand Your Catering Scope', 'Preview service style, meal sessions, and illustrative budget categories.'],
                ].map(([heading, body]) => (
                  <div key={heading} className="rounded-[6px] bg-[#10271F] border border-[#B89558]/40 p-3.5">
                    <p className="font-display text-lg text-[#E8BC73]">{heading}</p>
                    <p className="text-xs sm:text-sm text-[#E7EFDD]/85 mt-0.5">{body}</p>
                  </div>
                ))}
              </div>
            </InvitationBorder>
          </div>

          {/* Right Panel — Silk Ivory Enquiry Preview Form */}
          <div className="lg:col-span-7 rounded-[10px] border border-[#B89558] bg-[#FFF9ED] p-5 sm:p-8 shadow-lg space-y-6" data-aos="fade-left">
            <DemoNotice variant="maroon">
              <strong className="font-semibold">
                Catering enquiry preview only. No real booking or quotation service is available through this website.
              </strong>
            </DemoNotice>

            <div>
              <h3 className="secondary-heading text-[#163628]">
                Catering Quotation Enquiry — Demo
              </h3>
              <p className="text-xs sm:text-sm text-[#6B6B5E] mt-1">
                Personal contact fields below are intentionally disabled to protect visitor privacy. Only predefined non-personal catering preferences may be explored locally.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPreviewShown(true);
              }}
              className="space-y-5"
            >
              {/* Disabled Non-Editable Contact Placeholders */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-[8px] border border-[#DED5C2] bg-[#F5EBD8]/50">
                <div>
                  <label htmlFor="demo-full-name" className="block text-xs font-semibold text-[#6B6B5E] mb-1.5">
                    Full Name (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    disabled
                    readOnly
                    value="Sample Guest Name (Disabled)"
                    className="w-full min-h-[42px] rounded-[4px] border border-[#DED5C2] bg-[#EFECE4] px-3 text-xs text-[#6B6B5E] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-mobile" className="block text-xs font-semibold text-[#6B6B5E] mb-1.5">
                    Mobile Number (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-mobile"
                    type="text"
                    disabled
                    readOnly
                    value="+91 XXXXX XXXXX (Disabled)"
                    className="w-full min-h-[42px] rounded-[4px] border border-[#DED5C2] bg-[#EFECE4] px-3 text-xs text-[#6B6B5E] cursor-not-allowed"
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="block text-xs font-semibold text-[#6B6B5E] mb-1.5">
                    Email Address (Disabled Demo Field)
                  </label>
                  <input
                    id="demo-email"
                    type="text"
                    disabled
                    readOnly
                    value="guest@demo.example (Disabled)"
                    className="w-full min-h-[42px] rounded-[4px] border border-[#DED5C2] bg-[#EFECE4] px-3 text-xs text-[#6B6B5E] cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Predefined Interactive Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="enq-event-type" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Event Type
                  </label>
                  <select
                    id="enq-event-type"
                    value={prefs.eventType}
                    onChange={(e) => setPrefs((p) => ({ ...p, eventType: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_EVENT_TYPES.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-event-period" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Illustrative Event Period
                  </label>
                  <select
                    id="enq-event-period"
                    value={prefs.eventPeriod}
                    onChange={(e) => setPrefs((p) => ({ ...p, eventPeriod: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_EVENT_PERIODS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-location" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Sample Event Location
                  </label>
                  <select
                    id="enq-location"
                    value={prefs.location}
                    onChange={(e) => setPrefs((p) => ({ ...p, location: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_LOCATIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-guest-count" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Illustrative Guest Count
                  </label>
                  <select
                    id="enq-guest-count"
                    value={prefs.guestCount}
                    onChange={(e) => setPrefs((p) => ({ ...p, guestCount: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_GUEST_COUNTS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-meal-session" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Meal Session
                  </label>
                  <select
                    id="enq-meal-session"
                    value={prefs.mealSession}
                    onChange={(e) => setPrefs((p) => ({ ...p, mealSession: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_MEAL_SESSIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-culinary-pref" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Culinary Preference
                  </label>
                  <select
                    id="enq-culinary-pref"
                    value={prefs.culinaryPreference}
                    onChange={(e) => setPrefs((p) => ({ ...p, culinaryPreference: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_CULINARY_PREFERENCES.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-service-style" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Service Style
                  </label>
                  <select
                    id="enq-service-style"
                    value={prefs.serviceStyle}
                    onChange={(e) => setPrefs((p) => ({ ...p, serviceStyle: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_SERVICE_STYLES.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-menu-collection" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Catering Menu Collection
                  </label>
                  <select
                    id="enq-menu-collection"
                    value={prefs.menuCollection}
                    onChange={(e) => setPrefs((p) => ({ ...p, menuCollection: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {SIGNATURE_MENUS.map((col) => (
                      <option key={col.id} value={col.id}>{col.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-package" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Catering Package Interest
                  </label>
                  <select
                    id="enq-package"
                    value={prefs.packageInterest}
                    onChange={(e) => setPrefs((p) => ({ ...p, packageInterest: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {CATERING_PACKAGES.map((pkg) => (
                      <option key={pkg.id} value={pkg.id}>{pkg.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enq-live-counter" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Live Food Counter Interest
                  </label>
                  <select
                    id="enq-live-counter"
                    value={prefs.liveCounterInterest}
                    onChange={(e) => setPrefs((p) => ({ ...p, liveCounterInterest: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_LIVE_COUNTERS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="enq-budget-range" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-1.5">
                    Illustrative Budget Range
                  </label>
                  <select
                    id="enq-budget-range"
                    value={prefs.budgetRange}
                    onChange={(e) => setPrefs((p) => ({ ...p, budgetRange: e.target.value }))}
                    className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                  >
                    {ENQUIRY_BUDGET_RANGES.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Additional Service Preferences (Predefined Checkboxes) */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                  Additional Service Preferences (Illustrative Concepts Only)
                </p>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_ADDITIONAL_PREFERENCES.map((item) => {
                    const checked = prefs.additionalPreferences.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleAdditional(item)}
                        aria-pressed={checked}
                        className={`px-3 py-1.5 rounded-[4px] border text-xs font-medium transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                            : 'bg-white text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Non-Editable Additional Information Field */}
              <div>
                <label htmlFor="demo-additional-info" className="block text-xs font-semibold text-[#6B6B5E] mb-1.5">
                  Additional Information (Non-Editable Demonstration Field)
                </label>
                <textarea
                  id="demo-additional-info"
                  rows={2}
                  disabled
                  readOnly
                  value="Free-text input is disabled in this demonstration. Actual event notes, dietary allergies, or venue addresses are never collected."
                  className="w-full rounded-[4px] border border-[#DED5C2] bg-[#EFECE4] p-3 text-xs text-[#6B6B5E] cursor-not-allowed resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <PrimaryButton type="submit" variant="primary" showArrow={false}>
                  Preview My Catering Enquiry
                </PrimaryButton>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 min-h-[52px] px-5 py-3 rounded-[5px] border border-[#B89558] text-sm font-semibold text-[#63272D] hover:bg-[#F3E3DF]/50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Preferences</span>
                </button>
              </div>
            </form>

            {/* Demonstration Preview Summary */}
            {previewShown && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[8px] border-2 border-[#244B37] bg-[#E7EFDD] p-5 space-y-3"
              >
                <div className="flex items-start gap-2.5 text-[#163628]">
                  <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-[#244B37]" />
                  <p className="text-sm font-semibold leading-relaxed">
                    This is a catering services website demonstration. No personal information has been collected, no enquiry has been submitted, no commercial quotation has been issued and no catering booking has been created.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#163628] bg-white/80 rounded-[6px] p-3.5 border border-[#244B37]/20">
                  <p><strong>Event Type:</strong> {prefs.eventType}</p>
                  <p><strong>Event Period:</strong> {prefs.eventPeriod}</p>
                  <p><strong>Sample Location:</strong> {prefs.location}</p>
                  <p><strong>Sample Guests:</strong> {prefs.guestCount}</p>
                  <p><strong>Meal Session:</strong> {prefs.mealSession}</p>
                  <p><strong>Preference:</strong> {prefs.culinaryPreference}</p>
                  <p><strong>Service Style:</strong> {prefs.serviceStyle}</p>
                  <p><strong>Menu Collection:</strong> {selectedCollectionObj?.title}</p>
                  <p><strong>Package Interest:</strong> {selectedPackageObj?.title}</p>
                  <p><strong>Live Counter:</strong> {prefs.liveCounterInterest}</p>
                  <p className="sm:col-span-2">
                    <strong>Budget Category:</strong> {prefs.budgetRange}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
