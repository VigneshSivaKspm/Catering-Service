import React, { useMemo, useState } from 'react';
import { MapPin, Users, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { CelebrationLabel } from '../components/CelebrationLabel';
import { DemoNotice } from '../components/DemoNotice';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FICTIONAL_EVENTS, PORTFOLIO_NOTICE } from '../data/fictionalEvents';
import { formatIndianNumber } from '../utils/formatPrice';

const FILTER_GROUPS = [
  'All Events',
  'Weddings & Receptions',
  'Family & Cultural',
  'Corporate & Institutional',
  'Outdoor & Private',
];

function matchesPortfolioFilter(evt, group) {
  if (group === 'All Events') return true;
  if (group === 'Weddings & Receptions') {
    return ['Traditional Wedding', 'Wedding Reception', 'Engagement Ceremony'].includes(evt.eventType);
  }
  if (group === 'Family & Cultural') {
    return ['Family Function', 'Housewarming', 'Cultural Event', 'Community Gathering', 'Birthday Celebration'].includes(evt.eventType);
  }
  if (group === 'Corporate & Institutional') {
    return ['Corporate Conference', 'Corporate Dining'].includes(evt.eventType);
  }
  if (group === 'Outdoor & Private') {
    return ['Outdoor Wedding', 'Anniversary Celebration'].includes(evt.eventType);
  }
  return true;
}

export function EventPortfolio({ onSelectEvent }) {
  const [filterGroup, setFilterGroup] = useState('All Events');

  const filteredEvents = useMemo(
    () => FICTIONAL_EVENTS.filter((e) => matchesPortfolioFilter(e, filterGroup)),
    [filterGroup]
  );

  const featured = filteredEvents.filter((e) => e.featured);
  const supporting = filteredEvents.filter((e) => !e.featured);

  return (
    <section id="event-portfolio" className="section-pad bg-[#FFF9ED]">
      <div className="content-container space-y-10">
        <SectionHeading
          eyebrow="18 / OUR ILLUSTRATIVE EVENT PORTFOLIO"
          title="Beautiful Occasions. Distinctive Feasts."
          description="A Celebration in Every Frame — explore fictional event catering concepts showcasing how different culinary presentations may complement weddings, corporate gatherings and family celebrations."
        />

        {/* Occasion Category Filter */}
        <div className="flex flex-wrap gap-2">
          {FILTER_GROUPS.map((grp) => {
            const active = grp === filterGroup;
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setFilterGroup(grp)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-[5px] border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#244B37] text-[#FFF9ED] border-[#244B37]'
                    : 'bg-[#F5EBD8]/70 text-[#163628] border-[#DED5C2] hover:border-[#B89558]'
                }`}
              >
                {grp}
              </button>
            );
          })}
        </div>

        {/* Three Large Featured Event Stories */}
        {featured.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featured.map((evt, idx) => (
              <article
                key={evt.id}
                className="rounded-[10px] border border-[#B89558] bg-white overflow-hidden flex flex-col justify-between shadow-md"
                data-aos="fade-up"
                data-aos-delay={idx * 90}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={evt.image}
                      alt={evt.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <CelebrationLabel category={evt.eventType} />
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#80602B] font-semibold">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {evt.location} (Illustrative)
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {formatIndianNumber(evt.sampleGuests)} Sample Guests
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[#163628]">{evt.name}</h3>
                    <p className="text-sm text-[#6B6B5E] leading-relaxed">{evt.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectEvent(evt)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#244B37] hover:underline cursor-pointer"
                  >
                    <span>Explore Fictional Scenario</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Supporting Event Concepts */}
        {supporting.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {supporting.map((evt, idx) => (
              <article
                key={evt.id}
                className="rounded-[8px] border border-[#DED5C2] bg-[#F5EBD8]/50 overflow-hidden flex flex-col justify-between hover:border-[#B89558] transition-colors"
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={evt.image}
                      alt={evt.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <CelebrationLabel category={evt.eventType} />
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#80602B] font-medium">
                      <span>{evt.location}</span>
                      <span>•</span>
                      <span>{formatIndianNumber(evt.sampleGuests)} Sample Guests</span>
                    </div>
                    <h3 className="font-display text-xl text-[#163628]">{evt.name}</h3>
                    <p className="text-xs sm:text-sm text-[#6B6B5E] line-clamp-2">
                      {evt.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onSelectEvent(evt)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#244B37] hover:underline cursor-pointer"
                  >
                    <span>View Scenario Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <DemoNotice variant="maroon">{PORTFOLIO_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
