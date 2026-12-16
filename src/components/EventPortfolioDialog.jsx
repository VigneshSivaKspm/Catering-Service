import React from 'react';
import { MapPin, Users } from 'lucide-react';
import { ModalShell } from './ModalShell';
import { CelebrationLabel } from './CelebrationLabel';
import { DemoNotice } from './DemoNotice';
import { ImageWithFallback } from './ImageWithFallback';
import { SIGNATURE_MENUS } from '../data/signatureMenus';
import { PORTFOLIO_NOTICE } from '../data/fictionalEvents';
import { formatIndianNumber } from '../utils/formatPrice';

export function EventPortfolioDialog({ eventItem, onClose, onSelectCollection }) {
  if (!eventItem) return null;

  const collections = SIGNATURE_MENUS.filter((c) =>
    eventItem.menuCollectionIds.includes(c.id)
  );

  return (
    <ModalShell
      open={Boolean(eventItem)}
      onClose={onClose}
      title={eventItem.name}
      subtitle="Fictional Catering Portfolio Scenario"
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="relative aspect-[16/9] rounded-[8px] overflow-hidden border border-[#DED5C2]">
          <ImageWithFallback
            src={eventItem.image}
            alt={eventItem.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <CelebrationLabel category={eventItem.eventType} />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[#163628] bg-[#F5EBD8] border border-[#B89558]/50 rounded-[6px] px-4 py-3">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-4 h-4 text-[#80602B]" strokeWidth={1.75} />
            Illustrative Location: {eventItem.location}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Users className="w-4 h-4 text-[#80602B]" strokeWidth={1.75} />
            Sample Guests: {formatIndianNumber(eventItem.sampleGuests)} (Illustrative)
          </span>
        </div>

        <p className="text-base text-[#29322B] leading-relaxed">{eventItem.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4">
            <h4 className="font-display text-base text-[#163628] mb-1.5">
              Presentation Style Concept
            </h4>
            <p className="text-sm text-[#29322B]">{eventItem.presentationStyle}</p>
          </div>
          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4">
            <h4 className="font-display text-base text-[#163628] mb-1.5">
              Event Hospitality Concept
            </h4>
            <p className="text-sm text-[#29322B]">{eventItem.hospitalityConcept}</p>
          </div>
        </div>

        {collections.length > 0 && (
          <div>
            <h4 className="font-display text-base text-[#163628] mb-2">
              Menu Collection References
            </h4>
            <div className="flex flex-wrap gap-2">
              {collections.map((col) => (
                <a
                  key={col.id}
                  href="#menu-collections"
                  onClick={() => {
                    if (onSelectCollection) onSelectCollection(col.id);
                    onClose();
                  }}
                  className="px-3.5 py-2 rounded-[4px] border border-[#B89558] bg-[#FFF9ED] text-xs font-semibold text-[#163628] hover:bg-[#E7EFDD]"
                >
                  {col.title}
                </a>
              ))}
            </div>
          </div>
        )}

        <DemoNotice variant="maroon">{PORTFOLIO_NOTICE}</DemoNotice>
      </div>
    </ModalShell>
  );
}
