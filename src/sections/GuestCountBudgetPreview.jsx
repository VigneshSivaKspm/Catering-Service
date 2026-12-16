import React from 'react';
import { Calculator } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import { CATERING_PACKAGES } from '../data/cateringPackages';
import {
  GUEST_COUNT_OPTIONS,
  ADDITIONAL_COST_CONSIDERATIONS,
  BUDGET_PREVIEW_NOTICE,
} from '../data/guestCountOptions';
import { calculateDemoSubtotal } from '../utils/calculateDemoSubtotal';
import { formatIndianNumber, formatIndianRupee } from '../utils/formatPrice';

export function GuestCountBudgetPreview({
  selectedPackageId,
  onChangePackageId,
  guestCount,
  onChangeGuestCount,
}) {
  const activePkg =
    CATERING_PACKAGES.find((p) => p.id === selectedPackageId) || CATERING_PACKAGES[1];

  const calc = calculateDemoSubtotal(activePkg.perPersonRate, guestCount);

  return (
    <section
      id="budget-preview"
      className="section-pad bg-[#F5EBD8]/75 border-y border-[#DED5C2]"
    >
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="15 / ILLUSTRATIVE CATERING COST PREVIEW"
          title="Plan the Occasion. Explore the Possibilities."
          description="Understand the Scale of Your Feast — explore a simple demonstration of how a sample per-person catering rate relates to an illustrative guest count."
        />

        <InvitationBorder className="bg-[#FFF9ED] rounded-[8px]" innerClassName="p-6 sm:p-9 lg:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Selectors */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <label htmlFor="budget-package-select" className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#163628] mb-2.5">
                  Select Illustrative Package Concept
                </label>
                <select
                  id="budget-package-select"
                  value={activePkg.id}
                  onChange={(e) => onChangePackageId(e.target.value)}
                  className="w-full min-h-[48px] rounded-[5px] border border-[#B89558] bg-white px-4 text-sm sm:text-base font-medium text-[#163628]"
                >
                  {CATERING_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title} —{' '}
                      {pkg.perPersonRate !== null
                        ? `${formatIndianRupee(pkg.perPersonRate)} per person`
                        : 'Custom Scope'}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#163628] mb-2.5">
                  Illustrative Guest Count (Sample Values Only)
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {GUEST_COUNT_OPTIONS.map((count) => {
                    const selected = count === guestCount;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => onChangeGuestCount(count)}
                        aria-pressed={selected}
                        className={`min-h-[44px] px-2.5 py-2 rounded-[5px] border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                            : 'bg-white text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
                        }`}
                      >
                        {formatIndianNumber(count)} Guests
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[#6B6B5E]">
                  These sample values do not represent verified catering capacity.
                </p>
              </div>

              <div className="rounded-[8px] border border-[#DED5C2] bg-white p-5 space-y-2.5">
                <h3 className="font-display text-lg text-[#163628]">
                  Additional Real-World Cost Considerations (Excluded Below)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ADDITIONAL_COST_CONSIDERATIONS.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-[4px] bg-[#F5EBD8] text-xs text-[#29322B]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Proposal-Inspired Preview Output */}
            <div
              className="lg:col-span-6 rounded-[8px] border border-[#B89558] bg-[#163628] text-[#FFF9ED] p-6 sm:p-8 space-y-6 shadow-xl"
              aria-live="polite"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#B89558]/40 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73]">
                  <Calculator className="w-4 h-4" />
                  Illustrative Food Package Preview
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded bg-[#244B37] text-[#E7EFDD]">
                  Demo Arithmetic
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#B89558]/25 pb-3">
                  <span className="text-sm text-[#E7EFDD]/85">Selected Package</span>
                  <span className="font-display text-xl text-[#FFF9ED] text-right">
                    {activePkg.title}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#B89558]/25 pb-3">
                  <span className="text-sm text-[#E7EFDD]/85">Sample Guest Count</span>
                  <span className="font-semibold text-base text-[#FFF9ED]">
                    {formatIndianNumber(guestCount)} Guests
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4 border-b border-[#B89558]/25 pb-3">
                  <span className="text-sm text-[#E7EFDD]/85">Sample Per-Person Rate</span>
                  <span className="font-semibold text-base text-[#E8BC73]">
                    {activePkg.perPersonRate !== null
                      ? formatIndianRupee(activePkg.perPersonRate)
                      : 'Custom Scope'}
                  </span>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8BC73] mb-1">
                    Illustrative Food Package Subtotal
                  </p>
                  {calc.isCustomScope ? (
                    <p className="font-display text-2xl sm:text-3xl text-[#FFF9ED]">
                      {calc.message}
                    </p>
                  ) : (
                    <p className="package-price text-[#FFF9ED]">
                      {formatIndianRupee(calc.subtotal)}
                    </p>
                  )}
                </div>
              </div>

              <DemoNotice variant="dark">{BUDGET_PREVIEW_NOTICE}</DemoNotice>

              <PrimaryButton href="#quotation-preview" variant="darkLight" className="w-full">
                Continue to Catering Enquiry Preview
              </PrimaryButton>
            </div>
          </div>
        </InvitationBorder>
      </div>
    </section>
  );
}
