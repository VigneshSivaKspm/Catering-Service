import React from 'react';
import { ModalShell } from './ModalShell';
import { DietaryLabel } from './DietaryLabel';
import { DemoNotice } from './DemoNotice';
import { ImageWithFallback } from './ImageWithFallback';
import { MENU_CATEGORIES } from '../data/menuCategories';
import { getCollectionsForMenuItem } from '../utils/menuSelectors';

export function MenuItemDialog({ item, onClose, onSelectCollection }) {
  if (!item) return null;

  const category = MENU_CATEGORIES.find((c) => c.id === item.categoryId);
  const relatedCollections = getCollectionsForMenuItem(item.id);

  return (
    <ModalShell
      open={Boolean(item)}
      onClose={onClose}
      title={item.name}
      subtitle={`${category ? category.name : 'Culinary Concept'} • ${item.demonstrationStatus}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
          <div className="sm:col-span-5 aspect-square rounded-[8px] overflow-hidden border border-[#DED5C2]">
            <ImageWithFallback
              src={item.image}
              alt={item.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="sm:col-span-7 space-y-3">
            <DietaryLabel dietary={item.dietary} />
            <p className="text-sm sm:text-base text-[#29322B] leading-relaxed">
              {item.detailedDescription}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.cuisineTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-[4px] bg-[#F5EBD8] border border-[#DED5C2] text-xs font-medium text-[#80602B]"
                >
                  {tag}
                </span>
              ))}
              {item.mealSessions.map((session) => (
                <span
                  key={session}
                  className="px-2.5 py-0.5 rounded-[4px] bg-[#E7EFDD] text-xs font-medium text-[#244B37]"
                >
                  {session}
                </span>
              ))}
            </div>
          </div>
        </div>

        {item.exampleVariants && item.exampleVariants.length > 0 && (
          <div className="rounded-[8px] border border-[#B89558]/60 bg-[#F5EBD8]/70 p-4">
            <h4 className="font-display text-base text-[#163628] mb-2">
              Illustrative Counter Variants
            </h4>
            <ul className="space-y-1 text-sm text-[#29322B]">
              {item.exampleVariants.map((variant) => (
                <li key={variant}>• {variant}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4">
            <h4 className="font-display text-base text-[#163628] mb-2">
              Illustrative Principal Ingredients
            </h4>
            <ul className="space-y-1 text-sm text-[#29322B]">
              {item.ingredients.map((ing) => (
                <li key={ing}>• {ing}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4">
            <h4 className="font-display text-base text-[#63272D] mb-2">
              Possible Allergen Considerations
            </h4>
            <ul className="space-y-1 text-sm text-[#29322B]">
              {item.allergens.map((alg) => (
                <li key={alg}>• {alg}</li>
              ))}
            </ul>
          </div>
        </div>

        {relatedCollections.length > 0 && (
          <div>
            <h4 className="font-display text-base text-[#163628] mb-2">
              Featured In Signature Menu Collections
            </h4>
            <div className="flex flex-wrap gap-2">
              {relatedCollections.map((col) => (
                <a
                  key={col.id}
                  href="#menu-collections"
                  onClick={() => {
                    if (onSelectCollection) onSelectCollection(col.id);
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-[4px] border border-[#B89558] bg-[#F5EBD8] text-xs font-semibold text-[#163628] hover:bg-[#E7EFDD]"
                >
                  {col.title}
                </a>
              ))}
            </div>
          </div>
        )}

        <DemoNotice variant="leaf">
          All culinary items, recipes, ingredient descriptions and menu classifications are illustrative demonstration examples. Actual ingredients, allergens, cross-contact risks, and preparation methods must be verified with a real catering provider.
        </DemoNotice>
      </div>
    </ModalShell>
  );
}
