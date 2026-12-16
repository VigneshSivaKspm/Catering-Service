import React from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { JOURNAL_ARTICLES } from '../data/journalArticles';

export function CelebrationJournal({ onSelectArticle }) {
  const featured = JOURNAL_ARTICLES[0];
  const others = JOURNAL_ARTICLES.slice(1);

  return (
    <section id="celebration-journal" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="25 / CULINARY AND EVENT INSPIRATION"
          title="Thoughtful Ideas for Beautiful Celebrations."
          description="Stories From the Celebration Table — eight original educational articles exploring South Indian wedding menus, service formats, and dietary transparency."
        />

        {/* Dominant Featured Article */}
        <article
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[10px] overflow-hidden border border-[#B89558] bg-[#F5EBD8]/70 shadow-md"
          data-aos="fade-up"
        >
          <div className="lg:col-span-6 min-h-[260px]">
            <ImageWithFallback
              src={featured.image}
              alt={featured.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                <BookOpen className="w-3.5 h-3.5" /> Featured Article {featured.number} • {featured.category}
              </span>
              <h3 className="secondary-heading text-[#163628]">{featured.title}</h3>
              <p className="text-base text-[#29322B] leading-relaxed">{featured.excerpt}</p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onSelectArticle(featured)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[5px] bg-[#244B37] text-[#FFF9ED] text-sm font-semibold hover:bg-[#163628] cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>

        {/* Supporting Editorial Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((art, idx) => (
            <article
              key={art.id}
              className="rounded-[8px] border border-[#DED5C2] bg-white overflow-hidden flex flex-col justify-between hover:border-[#B89558] transition-colors"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 60}
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden">
                  <ImageWithFallback
                    src={art.image}
                    alt={art.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#80602B]">
                    {art.number} • {art.category}
                  </p>
                  <h3 className="font-display text-xl text-[#163628] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B6B5E] leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => onSelectArticle(art)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#244B37] hover:underline cursor-pointer"
                >
                  <span>Read Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
