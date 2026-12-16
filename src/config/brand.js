export const BRAND = {
  businessName: 'LEO Catering Services',
  shortName: 'LEO',
  tagline: 'Every Occasion. An Extraordinary Feast.',
  tamilHeroLine: 'விழாக்களுக்கு சிறப்பு சேர்க்கும் விருந்து.',
  tamilStoryQuote: 'ஒரு நல்ல விருந்து, ஒரு அழகான நினைவாக மாறும்.',
  tamilFinalLine: 'உங்கள் விழா சிறக்க, சுவையான விருந்து.',
  industry:
    'Wedding Catering, Event Catering, Corporate Catering, Traditional South Indian Catering & Culinary Hospitality',
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoPath: '/assets/branding/logo.png',
  phoneDisplay: '+91 XXXXX XXXXX',
  emails: {
    general: 'hello@leocatering.example',
    weddings: 'weddings@leocatering.example',
    corporate: 'corporate@leocatering.example',
    events: 'events@leocatering.example',
  },
  location: {
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    country: 'India',
    fullDisplay: 'Coimbatore, Tamil Nadu, India',
    addressNotice: 'Full business address to be provided by the client.',
  },
  officeHours: {
    days: 'Monday – Sunday',
    hours: '8:00 AM–8:00 PM',
    compact: 'Sample enquiry hours: 8 AM–8 PM',
    notice: 'These are fictional enquiry office hours, not actual catering service availability.',
  },
  demonstrationStatus: {
    badge: 'Catering Website Demonstration',
    shortNotice:
      'Frontend-only catering demonstration. Menus, sample prices, capacities, and locations are illustrative.',
    footerDisclaimer:
      'LEO Catering Services is a fictional catering website created solely for portfolio and demonstration purposes. All catering services, menu collections, package prices, guest counts, event portfolios, chef profiles, service arrangements, locations, testimonials and contact details are illustrative. No actual catering operations, bookings, commercial quotations, verified food safety certifications or service availability are represented.',
    dietaryDisclaimer:
      'Displayed ingredients, dietary classifications and allergen considerations are illustrative. Actual ingredients, preparation methods, cross-contact risks and dietary suitability must be verified with a real catering provider.',
  },
  developer: {
    prefix: 'Crafted By',
    name: 'Legendary One',
    url: 'https://www.legendaryone.in/',
  },
  navigation: {
    primary: [
      { id: 'our-story', label: 'Our Story', href: '#our-story' },
      { id: 'catering-services', label: 'Catering Services', href: '#catering-services', hasDropdown: 'services' },
      { id: 'wedding-catering', label: 'Wedding Catering', href: '#wedding-catering' },
      { id: 'menu-collections', label: 'Menu Collections', href: '#menu-collections', hasDropdown: 'menus' },
      { id: 'event-portfolio', label: 'Event Portfolio', href: '#event-portfolio' },
    ],
    contact: { id: 'contact', label: 'Contact', href: '#contact' },
    cta: { id: 'quotation-preview', label: 'Plan Your Feast', href: '#quotation-preview' },
    serviceDropdown: [
      { label: 'Wedding Catering', serviceId: 'traditional-wedding-catering', href: '#catering-services' },
      { label: 'Wedding Reception Catering', serviceId: 'wedding-reception-catering', href: '#catering-services' },
      { label: 'Engagement Catering', serviceId: 'engagement-ceremony-catering', href: '#catering-services' },
      { label: 'Corporate Catering', serviceId: 'corporate-catering', href: '#catering-services' },
      { label: 'Traditional Vegetarian Catering', serviceId: 'traditional-vegetarian-catering', href: '#catering-services' },
      { label: 'Non-Vegetarian Catering', serviceId: 'non-vegetarian-catering', href: '#catering-services' },
      { label: 'Birthday and Private Parties', serviceId: 'birthday-private-party-catering', href: '#catering-services' },
      { label: 'Religious and Cultural Events', serviceId: 'religious-cultural-catering', href: '#catering-services' },
      { label: 'Outdoor Catering', serviceId: 'outdoor-catering', href: '#catering-services' },
      { label: 'Institutional Catering', serviceId: 'institutional-catering', href: '#catering-services' },
    ],
    menuDropdown: [
      { label: 'Traditional Banana-Leaf Feast', collectionId: 'col-banana-leaf-feast', href: '#menu-collections' },
      { label: 'Wedding Reception Buffet', collectionId: 'col-multi-cuisine-reception', href: '#menu-collections' },
      { label: 'Premium Multi-Cuisine Buffet', collectionId: 'col-premium-veg-buffet', href: '#menu-collections' },
      { label: 'Breakfast Catering', collectionId: 'col-wedding-breakfast', href: '#menu-collections' },
      { label: 'Corporate Lunch Collection', collectionId: 'col-corporate-lunch', href: '#menu-collections' },
      { label: 'Live Food Counters', collectionId: 'col-live-counter-experience', href: '#live-counters' },
      { label: 'Desserts and Beverages', collectionId: null, href: '#desserts-beverages' },
    ],
  },
};
