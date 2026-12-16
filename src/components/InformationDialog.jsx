import React from 'react';
import { ModalShell } from './ModalShell';
import { DemoNotice } from './DemoNotice';
import { BRAND } from '../config/brand';

const INFO_CONTENT = {
  privacy: {
    subtitle: 'Demonstration Notice',
    title: 'Privacy Policy — Demo',
    paragraphs: [
      'LEO Catering Services is a frontend-only demonstration website created for portfolio and presentation purposes.',
      'This website does not collect personal information, store user entries in localStorage or sessionStorage, send emails, integrate WhatsApp messaging, or transmit form fields to any server or database.',
      'All name, telephone, email, and free-text fields in the catering enquiry preview remain disabled and non-editable to protect visitor privacy.',
    ],
  },
  terms: {
    subtitle: 'Demonstration Terms',
    title: 'Terms & Conditions — Demo',
    paragraphs: [
      'All catering services, menu collections, guest-count categories, package rates, event portfolios, chef profiles, locations, and perspectives displayed on this website are fictional demonstration examples.',
      'Nothing on this website constitutes a commercial offer, confirmed quotation, booking agreement, service availability guarantee, or binding hospitality contract.',
      'Actual event catering services must be arranged directly with a real catering business under verified written terms.',
    ],
  },
  pricing: {
    subtitle: 'Sample Rate Guidance',
    title: 'Catering Pricing Disclaimer',
    paragraphs: [
      'Illustrative per-person package rates (₹149 to ₹849 per person) and sample guest-count subtotals are fictional presentation examples only.',
      'Real-world catering costs depend on confirmed guest count, menu complexity, number of meal sessions, venue distance, transport, serving staff, catering vessels and equipment, furniture, live counters, and applicable taxes.',
      'The Bespoke Luxury Catering concept has no fixed rate and does not calculate a sample subtotal.',
    ],
  },
  dietary: {
    subtitle: 'Responsible Culinary Information',
    title: 'Food and Dietary Information Disclaimer',
    paragraphs: [
      BRAND.demonstrationStatus.dietaryDisclaimer,
      'This demonstration website does not represent FSSAI licensing, HACCP or ISO certification, separate vegetarian kitchens, allergen-free guarantees, organic certification, or Halal certification.',
      'Guests with food allergies or strict religious/dietary requirements must verify actual recipes, ingredients, cooking oils, and cross-contact procedures directly with a real catering provider before food is served or consumed.',
    ],
  },
};

export function InformationDialog({ infoKey, onClose }) {
  const data = infoKey ? INFO_CONTENT[infoKey] : null;
  if (!data) return null;

  return (
    <ModalShell
      open={Boolean(data)}
      onClose={onClose}
      title={data.title}
      subtitle={data.subtitle}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4 text-sm sm:text-base text-[#29322B] leading-relaxed">
        {data.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
        <DemoNotice variant="leaf">
          {BRAND.demonstrationStatus.shortNotice}
        </DemoNotice>
      </div>
    </ModalShell>
  );
}
