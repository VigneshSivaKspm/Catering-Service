import React, { useMemo, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { PrimaryButton } from '../components/PrimaryButton';
import { CelebrationLabel } from '../components/CelebrationLabel';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  OCCASION_TYPES,
  EXPLORER_GUEST_COUNTS,
  EXPLORER_MENU_PREFERENCES,
  EXPLORER_SERVICE_STYLES,
} from '../data/occasionTypes';
import { findMatchingCateringConcepts } from '../utils/cateringSelectors';
import { formatIndianRupee } from '../utils/formatPrice';

export function OccasionDiscovery({
  onSelectService,
  onSelectCollection,
  onApplyToQuotation,
}) {
  const [eventType, setEventType] = useState('Wedding');
  const [guestCount, setGuestCount] = useState('251–500 Guests');
  const [menuPreference, setMenuPreference] = useState('Exploring Options');
  const [serviceStyle, setServiceStyle] = useState('Not Yet Decided');
  const [hasSearched, setHasSearched] = useState(true);

  const results = useMemo(
    () => findMatchingCateringConcepts({ eventType, menuPreference, serviceStyle }),
    [eventType, menuPreference, serviceStyle]
  );

  const handleReset = () => {
    setEventType('All');
    setGuestCount('Not Yet Decided');
    setMenuPreference('Exploring Options');
    setServiceStyle('Not Yet Decided');
    setHasSearched(true);
  };

  return (
    <section id="occasion-explorer" className="section-pad bg-[#F5EBD8]/65 border-b border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="Every Occasion Has Its Own Feast"
          title="What Are You Celebrating?"
          description="Explore catering service concepts based on your occasion, preferred cuisine and event size."
          align="center"
        />

        <InvitationBorder className="bg-[#FFF9ED] rounded-[6px]" innerClassName="p-5 sm:p-8 lg:p-10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setHasSearched(true);
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <div>
              <label htmlFor="explorer-event-type" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Event Type
              </label>
              <select
                id="explorer-event-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full min-h-[46px] rounded-[5px] border border-[#B89558] bg-white px-3.5 text-sm text-[#29322B]"
              >
                {OCCASION_TYPES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'All' ? 'All Occasion Types' : opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="explorer-guest-count" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Illustrative Guest Count
              </label>
              <select
                id="explorer-guest-count"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="w-full min-h-[46px] rounded-[5px] border border-[#B89558] bg-white px-3.5 text-sm text-[#29322B]"
              >
                {EXPLORER_GUEST_COUNTS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="explorer-menu-pref" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Menu Preference
              </label>
              <select
                id="explorer-menu-pref"
                value={menuPreference}
                onChange={(e) => setMenuPreference(e.target.value)}
                className="w-full min-h-[46px] rounded-[5px] border border-[#B89558] bg-white px-3.5 text-sm text-[#29322B]"
              >
                {EXPLORER_MENU_PREFERENCES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="explorer-service-style" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Service Style
              </label>
              <select
                id="explorer-service-style"
                value={serviceStyle}
                onChange={(e) => setServiceStyle(e.target.value)}
                className="w-full min-h-[46px] rounded-[5px] border border-[#B89558] bg-white px-3.5 text-sm text-[#29322B]"
              >
                {EXPLORER_SERVICE_STYLES.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DED5C2]">
              <p className="text-xs text-[#6B6B5E] max-w-xl">
                Selected sample scale: <strong className="text-[#163628]">{guestCount}</strong> (illustrative planning category, not verified capacity).
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 text-sm font-medium text-[#63272D] hover:underline cursor-pointer"
                >
                  Show All Concepts
                </button>
                <PrimaryButton type="submit" variant="primary">
                  Explore Matching Catering Concepts
                </PrimaryButton>
              </div>
            </div>
          </form>

          {/* Filtered Discovery Results */}
          {hasSearched && (
            <div className="mt-8 pt-8 border-t border-[#B89558]/40 space-y-6">
              {results.services.length === 0 ? (
                <div className="rounded-[8px] border border-[#DED5C2] bg-[#F5EBD8]/70 p-6 text-center space-y-3">
                  <p className="font-display text-xl text-[#163628]">
                    No Exact Demonstration Combination Matched All Filters
                  </p>
                  <p className="text-sm text-[#6B6B5E] max-w-xl mx-auto">
                    Try broadening your Menu Preference to &ldquo;Exploring Options&rdquo; or Service Style to &ldquo;Not Yet Decided&rdquo; to view related celebratory catering concepts.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[5px] bg-[#244B37] text-[#FFF9ED] text-sm font-semibold cursor-pointer"
                  >
                    Reset Discovery Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {results.services.slice(0, 3).map((srv) => (
                      <article
                        key={srv.id}
                        className="rounded-[8px] border border-[#DED5C2] bg-white overflow-hidden flex flex-col justify-between shadow-xs"
                      >
                        <div>
                          <div className="aspect-[16/10] overflow-hidden relative">
                            <ImageWithFallback
                              src={srv.image}
                              alt={srv.alt}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-2.5 left-2.5">
                              <CelebrationLabel category={srv.occasionCategory} />
                            </div>
                          </div>
                          <div className="p-4 space-y-2">
                            <h3 className="font-display text-lg text-[#163628]">{srv.title}</h3>
                            <p className="text-xs sm:text-sm text-[#6B6B5E] line-clamp-2">
                              {srv.description}
                            </p>
                            <p className="text-xs font-medium text-[#244B37]">
                              Formats: {srv.sampleServiceFormats.join(' • ')}
                            </p>
                          </div>
                        </div>
                        <div className="px-4 pb-4 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectService && onSelectService(srv)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#244B37] hover:underline cursor-pointer"
                          >
                            View Service Concept <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>

                  {/* Suggested Menu Collections & Packages */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
                    <div className="rounded-[8px] border border-[#DED5C2] bg-[#E7EFDD]/60 p-4 space-y-2.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#244B37] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Suggested Menu Collections
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {results.collections.map((col) => (
                          <a
                            key={col.id}
                            href="#menu-collections"
                            onClick={() => onSelectCollection && onSelectCollection(col.id)}
                            className="px-3 py-1.5 rounded-[4px] bg-white border border-[#B89558]/60 text-xs font-semibold text-[#163628] hover:bg-[#FFF9ED]"
                          >
                            {col.title}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-[8px] border border-[#DED5C2] bg-[#F5EBD8]/70 p-4 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-1.5">
                          Related Sample Package Concepts
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {results.packages.map((pkg) => (
                            <a
                              key={pkg.id}
                              href="#catering-packages"
                              className="px-3 py-1 rounded-[4px] bg-white border border-[#DED5C2] text-xs font-medium text-[#29322B]"
                            >
                              {pkg.title} ({pkg.perPersonRate ? `${formatIndianRupee(pkg.perPersonRate)}/person` : 'Custom Scope'})
                            </a>
                          ))}
                        </div>
                      </div>
                      <a
                        href="#quotation-preview"
                        onClick={() =>
                          onApplyToQuotation &&
                          onApplyToQuotation({ eventType: eventType === 'All' ? 'Wedding' : eventType, guestCount })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244B37] hover:underline self-start"
                      >
                        Load preferences into Quotation Enquiry Preview <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="mt-6">
            <DemoNotice variant="ivory">
              Catering discovery uses predefined demonstration categories. Actual guest capacity, venue suitability, service availability and menu arrangements must be verified with a real catering provider.
            </DemoNotice>
          </div>
        </InvitationBorder>
      </div>
    </section>
  );
}
