import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { CULINARY_INGREDIENTS, INGREDIENTS_NOTICE } from '../data/ingredients';

export function CulinaryIngredients() {
  return (
    <section id="culinary-ingredients" className="section-pad bg-[#F5EBD8]/70 border-y border-[#DED5C2]">
      <div className="content-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="19 / INSPIRED BY REGIONAL FLAVOURS"
              title="Great Feasts Begin With Thoughtful Ingredients."
              description="The Ingredients Behind the Celebration — explore the regional spices, rice varieties, fresh herbs, lentils, coconut, and culinary staples that inspire our demonstration menus."
            />
          </div>
          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="aspect-[16/10] rounded-[10px] overflow-hidden border border-[#B89558] shadow-lg">
              <ImageWithFallback
                src="/assets/images/ingredients/spices-ingredients.jpg"
                alt="Traditional Indian culinary spices and ingredients arranged in bowls"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CULINARY_INGREDIENTS.map((ing, idx) => (
            <article
              key={ing.id}
              className="rounded-[8px] border border-[#B89558]/60 bg-[#FFF9ED] p-5 space-y-2"
              data-aos="fade-up"
              data-aos-delay={(idx % 4) * 60}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#80602B]">
                {ing.tag}
              </span>
              <h3 className="font-display text-xl text-[#163628]">{ing.title}</h3>
              <p className="text-xs sm:text-sm text-[#6B6B5E] leading-relaxed">
                {ing.description}
              </p>
            </article>
          ))}
        </div>

        <DemoNotice variant="ivory">{INGREDIENTS_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
