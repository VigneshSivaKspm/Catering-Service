import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { DietaryLabel } from '../components/DietaryLabel';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MENU_ITEMS } from '../data/menu';
import { MENU_CATEGORIES } from '../data/menuCategories';
import {
  DIETARY_FILTERS,
  MEAL_SESSION_FILTERS,
  CUISINE_FILTERS,
} from '../data/dietaryCategories';
import { filterMenuItems } from '../utils/filterMenu';

export function CateringMenuLibrary({ onSelectMenuItem }) {
  const [categoryId, setCategoryId] = useState('all');
  const [dietary, setDietary] = useState('All');
  const [mealSession, setMealSession] = useState('All');
  const [cuisine, setCuisine] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        categoryId,
        dietary,
        mealSession,
        cuisine,
        searchQuery,
      }),
    [categoryId, dietary, mealSession, cuisine, searchQuery]
  );

  const activeCategoryObj = MENU_CATEGORIES.find((c) => c.id === categoryId);

  const resetFilters = () => {
    setCategoryId('all');
    setDietary('All');
    setMealSession('All');
    setCuisine('All');
    setSearchQuery('');
  };

  return (
    <section id="complete-menu-library" className="section-pad bg-[#F5EBD8]/70 border-y border-[#DED5C2]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="08 / EXPLORE OUR MENU INSPIRATIONS"
          title="A Feast of Possibilities."
          description="Discover traditional South Indian favourites, regional Indian culinary concepts, contemporary celebration menus, live counters, desserts and refreshing beverages across 96 illustrative culinary concepts."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter & Category Directory */}
          <aside className="lg:col-span-4 space-y-6 rounded-[8px] border border-[#B89558] bg-[#FFF9ED] p-5 sm:p-6">
            {/* Local Menu Search */}
            <div>
              <label htmlFor="menu-search-input" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Search Menu Concepts
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#80602B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="menu-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search biryani, sambar, dosa..."
                  className="w-full min-h-[44px] rounded-[5px] border border-[#DED5C2] bg-white pl-9 pr-9 text-sm text-[#29322B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear menu search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6B5E] hover:text-[#163628] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Directory */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2.5">
                Menu Categories (12)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                <button
                  type="button"
                  onClick={() => setCategoryId('all')}
                  aria-pressed={categoryId === 'all'}
                  className={`flex items-center justify-between px-3 py-2 rounded-[4px] text-xs sm:text-sm font-medium border text-left cursor-pointer ${
                    categoryId === 'all'
                      ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                      : 'bg-white text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
                  }`}
                >
                  <span>All Menu Items</span>
                  <span className="text-[11px] opacity-80">{MENU_ITEMS.length}</span>
                </button>
                {MENU_CATEGORIES.map((cat) => {
                  const active = categoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoryId(cat.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between px-3 py-2 rounded-[4px] text-xs sm:text-sm font-medium border text-left cursor-pointer ${
                        active
                          ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                          : 'bg-white text-[#29322B] border-[#DED5C2] hover:border-[#B89558]'
                      }`}
                    >
                      <span>{cat.filterLabel}</span>
                      <span className="text-[11px] opacity-75">8</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dietary Preference */}
            <div>
              <label htmlFor="filter-dietary" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Dietary Preference
              </label>
              <select
                id="filter-dietary"
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
                className="w-full min-h-[44px] rounded-[5px] border border-[#DED5C2] bg-white px-3 text-sm text-[#29322B]"
              >
                {DIETARY_FILTERS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Meal Session */}
            <div>
              <label htmlFor="filter-session" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Meal Session
              </label>
              <select
                id="filter-session"
                value={mealSession}
                onChange={(e) => setMealSession(e.target.value)}
                className="w-full min-h-[44px] rounded-[5px] border border-[#DED5C2] bg-white px-3 text-sm text-[#29322B]"
              >
                {MEAL_SESSION_FILTERS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Cuisine Inspiration */}
            <div>
              <label htmlFor="filter-cuisine" className="block text-xs font-semibold uppercase tracking-wider text-[#163628] mb-2">
                Cuisine Inspiration
              </label>
              <select
                id="filter-cuisine"
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="w-full min-h-[44px] rounded-[5px] border border-[#DED5C2] bg-white px-3 text-sm text-[#29322B]"
              >
                {CUISINE_FILTERS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="w-full py-2.5 rounded-[5px] border border-[#B89558] text-xs font-semibold text-[#163628] hover:bg-[#F5EBD8] cursor-pointer"
            >
              Reset All Menu Filters
            </button>
          </aside>

          {/* Right Grand Menu Folio Sheet */}
          <div className="lg:col-span-8 menu-folio-sheet rounded-[4px] p-5 sm:p-8 lg:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#B89558]/50">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#80602B]">
                  The Grand Menu Folio
                </p>
                <h3 className="secondary-heading text-[#163628]">
                  {activeCategoryObj ? activeCategoryObj.name : 'Complete 96-Item Culinary Directory'}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6B5E] mt-1">
                  Showing {filteredItems.length} of {MENU_ITEMS.length} illustrative culinary concepts (click any dish for ingredients &amp; allergens).
                </p>
              </div>
              {activeCategoryObj && (
                <div className="w-28 h-20 rounded-[6px] overflow-hidden border border-[#B89558] shrink-0 hidden sm:block">
                  <ImageWithFallback
                    src={activeCategoryObj.image}
                    alt={activeCategoryObj.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="py-12 text-center space-y-3">
                <p className="font-display text-2xl text-[#163628]">No Menu Concepts Matched</p>
                <p className="text-sm text-[#6B6B5E]">
                  Try clearing your search or widening the dietary, meal-session, or cuisine filters.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-[5px] bg-[#244B37] text-[#FFF9ED] text-sm font-semibold cursor-pointer"
                >
                  Show All 96 Menu Concepts
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                {filteredItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectMenuItem(item)}
                    className="text-left pb-3.5 border-b border-[#DED5C2] hover:border-[#B89558] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-lg text-[#163628] group-hover:text-[#244B37]">
                        {item.name}
                      </h4>
                      <DietaryLabel dietary={item.dietary} compact={true} className="shrink-0 mt-0.5" />
                    </div>
                    <p className="text-xs sm:text-sm text-[#6B6B5E] mt-1">
                      {item.shortDescription}
                    </p>
                    <p className="text-[11px] text-[#80602B] mt-1 font-medium">
                      {item.mealSessions.join(' • ')} — View Details →
                    </p>
                  </button>
                ))}
              </div>
            )}

            <DemoNotice variant="ivory">
              All culinary items, recipes, ingredient descriptions and menu classifications are illustrative demonstration examples. Actual menus, preparation methods, dietary suitability, ingredient availability and allergen information must be confirmed with a real catering provider.
            </DemoNotice>
          </div>
        </div>
      </div>
    </section>
  );
}
