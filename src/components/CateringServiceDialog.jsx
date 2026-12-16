import React from 'react';
import { ModalShell } from './ModalShell';
import { CelebrationLabel } from './CelebrationLabel';
import { DemoNotice } from './DemoNotice';
import { PrimaryButton } from './PrimaryButton';
import { ImageWithFallback } from './ImageWithFallback';
import { SIGNATURE_MENUS } from '../data/signatureMenus';

export function CateringServiceDialog({
  service,
  onClose,
  onExploreQuotation,
  onSelectCollection,
}) {
  if (!service) return null;

  const relatedCollections = SIGNATURE_MENUS.filter((c) =>
    service.relatedMenuCollectionIds.includes(c.id)
  );

  return (
    <ModalShell
      open={Boolean(service)}
      onClose={onClose}
      title={service.title}
      subtitle={`Service ${service.number} • Catering Concept`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-6">
        <div className="relative aspect-[16/9] rounded-[8px] overflow-hidden border border-[#DED5C2]">
          <ImageWithFallback
            src={service.image}
            alt={service.alt}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <CelebrationLabel category={service.occasionCategory} />
          </div>
        </div>

        <p className="text-base text-[#29322B] leading-relaxed">{service.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4">
            <h4 className="font-display text-lg text-[#163628] mb-3">Illustrative Inclusions</h4>
            <ul className="space-y-2 text-sm text-[#29322B]">
              {service.sampleInclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#244B37] shrink-0" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[8px] border border-[#DED5C2] bg-white p-4 space-y-4">
            <div>
              <h4 className="font-display text-lg text-[#163628] mb-2">Sample Service Formats</h4>
              <ul className="space-y-1.5 text-sm text-[#29322B]">
                {service.sampleServiceFormats.map((fmt) => (
                  <li key={fmt}>• {fmt}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-lg text-[#163628] mb-2">
                Event Planning Considerations
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#6B6B5E]">
                {service.planningConsiderations.map((note) => (
                  <li key={note}>• {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {relatedCollections.length > 0 && (
          <div>
            <h4 className="font-display text-lg text-[#163628] mb-2.5">
              Suggested Menu Collection References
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
                  className="inline-flex items-center px-3.5 py-2 rounded-[5px] border border-[#B89558] bg-[#F5EBD8] text-xs font-semibold text-[#163628] hover:bg-[#E7EFDD] transition-colors"
                >
                  {col.title}
                </a>
              ))}
            </div>
          </div>
        )}

        <DemoNotice variant="ivory">{service.disclaimer}</DemoNotice>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#DED5C2]">
          <PrimaryButton variant="secondary" showArrow={false} onClick={onClose}>
            Close
          </PrimaryButton>
          <PrimaryButton
            variant="primary"
            href="#quotation-preview"
            onClick={() => {
              if (onExploreQuotation) onExploreQuotation(service);
              onClose();
            }}
          >
            Preview Catering Enquiry
          </PrimaryButton>
        </div>
      </div>
    </ModalShell>
  );
}
