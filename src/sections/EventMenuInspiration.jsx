import React, { useMemo, useState } from 'react';
import { RotateCcw, Check, AlertCircle } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { InvitationBorder } from '../components/InvitationBorder';
import { DietaryLabel } from '../components/DietaryLabel';
import { PrimaryButton } from '../components/PrimaryButton';
import { DemoNotice } from '../components/DemoNotice';
import {
  BUILDER_OCCASIONS,
  BUILDER_PREFERENCES,
  BUILDER_SESSIONS,
  BUILDER_CATEGORY_GROUPS,
} from '../data/menuBuilderOptions';
import { MENU_ITEMS } from '../data/menu';

const DEFAULT_SELECTED = [
  'menu-rose-milk',
  'menu-paneer-tikka',
  'menu-paneer-butter-masala',
  'menu-veg-dum-biryani',
  'menu-butter-naan',
  'menu-onion-raita',
  'menu-gulab-jamun',
];

function isItemCompatibleWithPreference(item, preference) {
  if (preference === 'Vegetarian') {
    return item.dietary === 'Vegetarian';
  }
  if (preference === 'Non-Vegetarian') {
    return item.dietary === 'Non-Vegetarian' || item.dietary === 'Mixed Options (Veg & Non-Veg)';
  }
  // Mixed Menu permits all canonical items
  return true;
}

export function EventMenuInspiration() {
  const [occasion, setOccasion] = useState('Wedding');
  const [preference, setPreference] = useState('Vegetarian');
  const [mealSession, setMealSession] = useState('Lunch');
  const [selectedIds, setSelectedIds] = useState(DEFAULT_SELECTED);
  const [compatibilityMessage, setCompatibilityMessage] = useState('');
  const [previewExpanded, setPreviewExpanded] = useState(true);

  const handlePreferenceChange = (newPref) => {
    setPreference(newPref);
    const removedNames = [];
    const nextIds = selectedIds.filter((id) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      if (!item) return false;
      const ok = isItemCompatibleWithPreference(item, newPref);
      if (!ok) removedNames.push(item.name);
      return ok;
    });
    setSelectedIds(nextIds);
    if (removedNames.length > 0) {
      setCompatibilityMessage(
        `Removed ${removedNames.length} selection${removedNames.length > 1 ? 's' : ''} incompatible with "${newPref}": ${removedNames.join(', ')}.`
      );
    } else {
      setCompatibilityMessage('');
    }
  };

  const toggleItem = (id) => {
    setCompatibilityMessage('');
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleReset = () => {
    setOccasion('Wedding');
    setPreference('Vegetarian');
    setMealSession('Lunch');
    setSelectedIds([]);
    setCompatibilityMessage('');
  };

  const groupedAvailable = useMemo(() => {
    return BUILDER_CATEGORY_GROUPS.map((group) => {
      const items = MENU_ITEMS.filter(
        (m) =>
          group.categoryIds.includes(m.categoryId) &&
          isItemCompatibleWithPreference(m, preference)
      );
      return { ...group, items };
    }).filter((g) => g.items.length > 0);
  }, [preference]);

  const groupedSelected = useMemo(() => {
    const selectedSet = new Set(selectedIds);
    return BUILDER_CATEGORY_GROUPS.map((group) => {
      const items = MENU_ITEMS.filter(
        (m) => group.categoryIds.includes(m.categoryId) && selectedSet.has(m.id)
      );
      return { label: group.label, items };
    }).filter((g) => g.items.length > 0);
  }, [selectedIds]);

  return (
    <section
      id="menu-inspiration-builder"
      className="section-pad bg-[#F5EBD8]/75 border-y border-[#DED5C2]"
    >
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="13 / IMAGINE YOUR PERFECT EVENT MENU"
          title="Bring Your Celebration Menu to Life."
          description="Design Your Celebration Feast — Demo. Explore how different culinary selections can come together in an illustrative catering menu."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Steps 01–04 Selection Controls */}
          <div className="lg:col-span-7 space-y-6 rounded-[8px] border border-[#B89558] bg-[#FFF9ED] p-5 sm:p-8">
            {/* Step 01, 02, 03 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-[#DED5C2]">
              <div>
                <label htmlFor="builder-occasion" className="block text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-2">
                  Step 01 — Occasion
                </label>
                <select
                  id="builder-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                >
                  {BUILDER_OCCASIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="builder-preference" className="block text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-2">
                  Step 02 — Preference
                </label>
                <select
                  id="builder-preference"
                  value={preference}
                  onChange={(e) => handlePreferenceChange(e.target.value)}
                  className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                >
                  {BUILDER_PREFERENCES.map((pref) => (
                    <option key={pref} value={pref}>
                      {pref}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="builder-session" className="block text-xs font-semibold uppercase tracking-wider text-[#80602B] mb-2">
                  Step 03 — Meal Session
                </label>
                <select
                  id="builder-session"
                  value={mealSession}
                  onChange={(e) => setMealSession(e.target.value)}
                  className="w-full min-h-[44px] rounded-[5px] border border-[#B89558] bg-white px-3 text-sm text-[#29322B]"
                >
                  {BUILDER_SESSIONS.map((sess) => (
                    <option key={sess} value={sess}>
                      {sess}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {compatibilityMessage && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-2.5 rounded-[6px] border border-[#9A551C]/50 bg-[#FBF2E1] px-4 py-3 text-xs sm:text-sm text-[#9A551C]"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{compatibilityMessage}</span>
              </div>
            )}

            {/* Step 04 — Predefined Menu Categories */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl text-[#163628]">
                  Step 04 — Choose Predefined Menu Items
                </h3>
                <span className="text-xs font-semibold text-[#244B37]">
                  {selectedIds.length} Selected
                </span>
              </div>

              <div className="space-y-5 max-h-[540px] overflow-y-auto pr-1">
                {groupedAvailable.map((group) => (
                  <div key={group.label} className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#80602B]">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => {
                        const checked = selectedIds.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-pressed={checked}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-[5px] border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                              checked
                                ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                                : 'bg-white text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
                            }`}
                          >
                            {checked && <Check className="w-3.5 h-3.5 text-[#E8BC73]" />}
                            <span>{item.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#DED5C2]">
              <PrimaryButton
                variant="primary"
                showArrow={false}
                onClick={() => setPreviewExpanded(true)}
              >
                Preview My Celebration Menu
              </PrimaryButton>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 min-h-[52px] px-5 py-3 rounded-[5px] border border-[#B89558] text-sm font-semibold text-[#63272D] hover:bg-[#F3E3DF]/50 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Menu Selections</span>
              </button>
            </div>
          </div>

          {/* Step 05 — Static Invitation-Inspired Menu Folio Preview */}
          <div className="lg:col-span-5" aria-live="polite">
            <InvitationBorder className="menu-folio-sheet rounded-[6px]" innerClassName="p-6 sm:p-8 space-y-5">
              <div className="text-center border-b border-[#B89558]/50 pb-4 space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#80602B]">
                  Step 05 — Illustrative Menu Folio Preview
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#163628]">
                  {occasion} Feast Concept
                </h3>
                <p className="editorial-annotation text-base text-[#63272D]">
                  {mealSession} • {preference}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#244B37] bg-[#E7EFDD] px-3.5 py-2 rounded-[4px]">
                <span>Selected Culinary Concepts</span>
                <span>{selectedIds.length} Items</span>
              </div>

              {previewExpanded && (
                <div className="space-y-4">
                  {groupedSelected.length === 0 ? (
                    <p className="text-sm text-[#6B6B5E] text-center py-6">
                      No dishes selected yet. Choose items on the left to compose your temporary menu folio preview.
                    </p>
                  ) : (
                    groupedSelected.map((group) => (
                      <div key={group.label} className="space-y-1.5">
                        <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#80602B]">
                          {group.label}
                        </h4>
                        <ul className="space-y-1.5">
                          {group.items.map((item) => (
                            <li
                              key={item.id}
                              className="flex items-center justify-between gap-2 text-sm text-[#29322B] border-b border-[#DED5C2]/60 pb-1"
                            >
                              <span className="font-medium">{item.name}</span>
                              <DietaryLabel dietary={item.dietary} compact={true} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))
                  )}
                </div>
              )}

              <DemoNotice variant="ivory">
                This is an illustrative catering menu builder. Selected dishes represent demonstration preferences only. Actual menu feasibility, quantities, dietary requirements and commercial pricing must be confirmed with a real catering provider.
              </DemoNotice>
            </InvitationBorder>
          </div>
        </div>
      </div>
    </section>
  );
}
