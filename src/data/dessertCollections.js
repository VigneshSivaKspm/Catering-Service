export const DESSERT_AND_BEVERAGE_TABS = [
  {
    id: 'traditional-sweets',
    label: 'Traditional Sweets',
    subtitle: 'Heirloom ghee sweets and slow-simmered payasams',
    canonicalItemIds: [
      'menu-mysore-pak',
      'menu-rava-kesari',
      'menu-gulab-jamun',
      'menu-badam-halwa',
      'menu-pal-payasam',
      'menu-elaneer-payasam',
    ],
    presentationConcepts: [],
    image: '/assets/images/desserts/indian-sweets.jpg',
  },
  {
    id: 'contemporary-desserts',
    label: 'Contemporary Desserts',
    subtitle: 'Chilled reception sweets and curated dessert table concepts',
    canonicalItemIds: [
      'menu-fruit-custard',
      'menu-vanilla-ice-cream',
      'menu-live-ice-cream-sundae',
    ],
    presentationConcepts: [
      {
        id: 'concept-dessert-platter',
        name: 'Celebration Dessert Platter Concept',
        description:
          'A styled table arrangement pairing seasonal fruit bowls, miniature sweets, and chilled desserts (presentation concept, not an individual canonical menu item).',
        dietary: 'Vegetarian Presentation Concept',
      },
    ],
    image: '/assets/images/desserts/dessert-platter.jpg',
  },
  {
    id: 'beverages',
    label: 'Beverages',
    subtitle: '100% non-alcoholic traditional coffees, spiced teas, and chilled celebration refreshers',
    canonicalItemIds: [
      'menu-filter-coffee',
      'menu-masala-tea',
      'menu-rose-milk',
      'menu-badam-milk',
      'menu-mango-lassi',
      'menu-fresh-lime-juice',
      'menu-mint-citrus-cooler',
      'menu-tender-coconut-drink',
    ],
    presentationConcepts: [],
    image: '/assets/images/beverages/welcome-drinks.jpg',
  },
];
