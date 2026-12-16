export const COVERAGE_REGIONS = [
  {
    id: 'region-west',
    name: 'Western Tamil Nadu',
    locations: [
      'Coimbatore',
      'Erode',
      'Tiruppur',
      'Gobichettipalayam',
      'Pollachi',
      'Salem',
      'Namakkal',
      'Tiruchengode',
      'Karur',
      'Dindigul',
    ],
  },
  {
    id: 'region-central',
    name: 'Central Tamil Nadu',
    locations: ['Trichy', 'Thanjavur', 'Pudukkottai'],
  },
  {
    id: 'region-north',
    name: 'Northern Tamil Nadu',
    locations: ['Chennai', 'Kanchipuram', 'Vellore', 'Hosur', 'Krishnagiri'],
  },
  {
    id: 'region-south',
    name: 'Southern Tamil Nadu',
    locations: ['Madurai', 'Tirunelveli', 'Thoothukudi', 'Nagercoil'],
  },
];

export const ALL_COVERAGE_LOCATIONS = COVERAGE_REGIONS.flatMap((r) => r.locations);

export const COVERAGE_NOTICE =
  'These locations are illustrative regional audience and service coverage examples. Actual catering coverage, travel arrangements, transportation charges and availability must be confirmed with a real provider.';
