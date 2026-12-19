export type ListingCategory = 'Buy' | 'Rent';
export type PropertyType = 'House' | 'Villa' | 'Duplex' | 'Penthouse';
export type RegionId = 'All' | 'Florida' | 'New York City' | 'San Francisco' | 'California';

export interface PropertyListing {
  id: string;
  title: string;
  address: string;
  region: Exclude<RegionId, 'All'>;
  category: ListingCategory;
  type: PropertyType;
  price: number;
  priceLabel: string;
  priceUnit?: string;
  beds: number;
  baths: number;
  sqft: number;
  yearBuilt: number;
  rating: number;
  image: string;
  secondaryImage: string;
  mapX: number; // percentage 0..100
  mapY: number; // percentage 0..100
  description: string;
  highlights: string[];
  agent: {
    name: string;
    role: string;
    phone: string;
    email: string;
  };
}

export interface RegionInfo {
  id: Exclude<RegionId, 'All'>;
  label: string;
  tagline: string;
  listingCount: number;
  avgPrice: string;
  image: string;
}

export interface ServiceItem {
  id: 'buy' | 'rent' | 'sell';
  title: string;
  description: string;
  ctaLabel: string;
  accent: 'amber' | 'stone' | 'emerald';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  rating: number;
  homeImage: string;
  homeTitle: string;
}

export interface AgentProfile {
  id: string;
  name: string;
  region: Exclude<RegionId, 'All'>;
  specialty: string;
  experience: string;
  closedVolume: string;
  phone: string;
  email: string;
  image: string;
}

export const IMAGES = {
  heroVilla: '/images/hero_limestone_villa_1797697882534.jpg',
  florida: '/images/estate_florida_mediterranean_1797697883420.jpg',
  nyc: '/images/estate_nyc_townhouse_1797697883996.jpg',
  sf: '/images/estate_sf_coastal_1797697884513.jpg',
  california: '/images/estate_california_manor_1797697883968.jpg',
  interior: '/images/estate_interior_living_1797697885084.jpg',
} as const;

export const REGIONS: RegionInfo[] = [
  {
    id: 'Florida',
    label: 'Florida',
    tagline: 'Sunlit courtyard villas & coastal estates',
    listingCount: 142,
    avgPrice: '$2.8M',
    image: IMAGES.florida,
  },
  {
    id: 'New York City',
    label: 'New York City',
    tagline: 'Modern limestone townhouses & sky duplexes',
    listingCount: 218,
    avgPrice: '$3.6M',
    image: IMAGES.nyc,
  },
  {
    id: 'San Francisco',
    label: 'San Francisco',
    tagline: 'Ocean-view Spanish Revival retreats',
    listingCount: 96,
    avgPrice: '$3.1M',
    image: IMAGES.sf,
  },
  {
    id: 'California',
    label: 'California',
    tagline: 'Private hillside manors & vineyard compounds',
    listingCount: 184,
    avgPrice: '$4.2M',
    image: IMAGES.california,
  },
];

export const PROPERTIES: PropertyListing[] = [
  {
    id: 'prop-nyc-01',
    title: 'Modern Architectural Masterpiece',
    address: '248 E 72nd Street, New York, NY 10021',
    region: 'New York City',
    category: 'Buy',
    type: 'House',
    price: 2725000,
    priceLabel: '$2,725,000',
    beds: 4,
    baths: 4,
    sqft: 3280,
    yearBuilt: 2022,
    rating: 4.9,
    image: IMAGES.florida,
    secondaryImage: IMAGES.interior,
    mapX: 49,
    mapY: 46,
    description:
      'Set behind manicured boxwood walls, this residence blends hand-dressed limestone elevations with steel-framed arched glazing that opens directly onto a quiet south-facing courtyard.',
    highlights: [
      'Private walled limestone garden & fountain',
      'Custom white oak millwork & radiant heated floors',
      'Double-height great room with 16ft ceiling span',
      'Chef kitchen outfitted with honed travertine islands',
    ],
    agent: {
      name: 'Elena Vance',
      role: 'Senior Residential Advisor',
      phone: '+1 (212) 485-0648',
      email: 'elena.vance@realtoestates.com',
    },
  },
  {
    id: 'prop-nyc-02',
    title: 'Minimalist Duplex Residence',
    address: '118 Mercer Terrace, New York, NY 10012',
    region: 'New York City',
    category: 'Buy',
    type: 'Duplex',
    price: 3927000,
    priceLabel: '$3,927,000',
    beds: 5,
    baths: 5,
    sqft: 3950,
    yearBuilt: 2023,
    rating: 4.8,
    image: IMAGES.nyc,
    secondaryImage: IMAGES.interior,
    mapX: 66,
    mapY: 29,
    description:
      'An architectural duplex defined by crisp pitched zinc gables, expansive black-bronze windows, and effortless indoor-outdoor flow onto a private landscaped terrace.',
    highlights: [
      'Triple-pane acoustic glazing across both floors',
      'Direct private elevator vestibule & gallery hall',
      'Primary suite with glass loggia & soaking tub',
      'Integrated geothermal climate & shading system',
    ],
    agent: {
      name: 'Marcus Sterling',
      role: 'Managing Partner, Northeast',
      phone: '+1 (212) 485-0712',
      email: 'marcus.sterling@realtoestates.com',
    },
  },
  {
    id: 'prop-fl-01',
    title: 'Coral Gables Courtyard Villa',
    address: '4120 Alhambra Circle, Palm Beach, FL 33480',
    region: 'Florida',
    category: 'Buy',
    type: 'Villa',
    price: 2180000,
    priceLabel: '$2,180,000',
    beds: 4,
    baths: 4,
    sqft: 4120,
    yearBuilt: 2021,
    rating: 4.9,
    image: IMAGES.heroVilla,
    secondaryImage: IMAGES.interior,
    mapX: 34,
    mapY: 64,
    description:
      'Framed by climbing bougainvillea and stately palms, this Mediterranean estate offers breezy arched loggias, hand-cut coral stone terraces, and a quiet central reflecting pool.',
    highlights: [
      'Wrap-around arched colonnade for shaded dining',
      'Impact-rated mahogany doors & clay barrel roof',
      'Detached guest casita overlooking courtyard lawn',
      'Steps from Intracoastal mooring & coastal paths',
    ],
    agent: {
      name: 'Claire Morales',
      role: 'Coastal Estates Director',
      phone: '+1 (561) 304-9210',
      email: 'claire.morales@realtoestates.com',
    },
  },
  {
    id: 'prop-sf-01',
    title: 'Pacific Bluff Revival Estate',
    address: '890 Sea Cliff Drive, San Francisco, CA 94121',
    region: 'San Francisco',
    category: 'Buy',
    type: 'Villa',
    price: 4650000,
    priceLabel: '$4,650,000',
    beds: 5,
    baths: 6,
    sqft: 4680,
    yearBuilt: 2019,
    rating: 5.0,
    image: IMAGES.sf,
    secondaryImage: IMAGES.interior,
    mapX: 28,
    mapY: 36,
    description:
      'Perched above the Pacific coastline, this Spanish Revival sanctuary captures sweeping sunset views from its heated turquoise terrace pool and arched oceanfront gallery.',
    highlights: [
      'Heated saltwater horizon pool over coastal bluff',
      'Terracotta-tiled viewing tower & wine cellar',
      'Bespoke lime-plaster walls & reclaimed oak beams',
      'Private three-car limestone motor court',
    ],
    agent: {
      name: 'Julian Park',
      role: 'Northern California Lead',
      phone: '+1 (415) 890-4418',
      email: 'julian.park@realtoestates.com',
    },
  },
  {
    id: 'prop-ca-01',
    title: 'Montecito Ridge Manor',
    address: '1540 Eucalyptus Lane, Santa Barbara, CA 93108',
    region: 'California',
    category: 'Rent',
    type: 'Villa',
    price: 18500,
    priceLabel: '$18,500',
    priceUnit: '/month',
    beds: 6,
    baths: 7,
    sqft: 6240,
    yearBuilt: 2020,
    rating: 4.9,
    image: IMAGES.california,
    secondaryImage: IMAGES.interior,
    mapX: 62,
    mapY: 67,
    description:
      'Available for seasonal or annual lease, this gated hillside compound spans 2.4 private acres with cypress-lined drives, a central fountain court, and panoramic mountain vistas.',
    highlights: [
      'Full furnishing curated with travertine & linen pieces',
      'Resort-scale lap pool, spa pavilion & outdoor kitchen',
      'Dedicated staff quarters & private screening room',
      'Weekly estate concierge & grounds maintenance included',
    ],
    agent: {
      name: 'Julian Park',
      role: 'Northern California Lead',
      phone: '+1 (415) 890-4418',
      email: 'julian.park@realtoestates.com',
    },
  },
  {
    id: 'prop-nyc-03',
    title: 'Limestone Gallery Penthouse',
    address: '74 Mercer Court, New York, NY 10013',
    region: 'New York City',
    category: 'Rent',
    type: 'Penthouse',
    price: 12400,
    priceLabel: '$12,400',
    priceUnit: '/month',
    beds: 3,
    baths: 3,
    sqft: 2490,
    yearBuilt: 2024,
    rating: 4.8,
    image: IMAGES.interior,
    secondaryImage: IMAGES.nyc,
    mapX: 40,
    mapY: 22,
    description:
      'Bathed in steady morning light through towering arched casement windows, this gallery-inspired rental pairs museum-grade plaster surfaces with serene architectural calm.',
    highlights: [
      'Double-height sunlit salon with travertine hearth',
      'Wide-plank European oak flooring throughout',
      'Private landscaped terrace overlooking historic blocks',
      '24-hour attended lobby & bicycle valet',
    ],
    agent: {
      name: 'Elena Vance',
      role: 'Senior Residential Advisor',
      phone: '+1 (212) 485-0648',
      email: 'elena.vance@realtoestates.com',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'buy',
    title: 'Buy Properties',
    description:
      'Explore verified architectural homes with transparent pricing, private tours, and dedicated acquisition counsel from offer through closing.',
    ctaLabel: 'Browse Homes',
    accent: 'emerald',
  },
  {
    id: 'rent',
    title: 'Rent Properties',
    description:
      'Filter curated residences and seasonal villas by neighborhood, architectural style, and flexible lease terms tailored to your schedule.',
    ctaLabel: 'View Rentals',
    accent: 'amber',
  },
  {
    id: 'sell',
    title: 'Sell Properties',
    description:
      'Position your residence before qualified domestic and international buyers with editorial photography, pricing strategy, and discreet outreach.',
    ctaLabel: 'Request Valuation',
    accent: 'stone',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-01',
    quote:
      'The entire process was effortless. Their eye for architectural proportion and deep familiarity with quiet residential streets saved us months of searching—we closed on our home well below initial asking.',
    author: 'Savannah Nguyen',
    role: 'Property Investor',
    location: 'New York City',
    rating: 5,
    homeImage: IMAGES.nyc,
    homeTitle: 'Minimalist Duplex Residence',
  },
  {
    id: 'test-02',
    quote:
      'Listing our coastal villa with Realto brought three qualified offers within fourteen days. Their editorial presentation captured the light, stonework, and privacy better than any traditional brokerage.',
    author: 'David & Claire Hartwell',
    role: 'Home Sellers',
    location: 'San Francisco',
    rating: 5,
    homeImage: IMAGES.sf,
    homeTitle: 'Pacific Bluff Revival Estate',
  },
  {
    id: 'test-03',
    quote:
      'Moving between coasts required a partner who understood long-term value. Realto arranged private video walkthroughs, neighborhood briefings, and inspections seamlessly before we ever flew in.',
    author: 'Arjun Patel',
    role: 'Principal Architect',
    location: 'Palm Beach, Florida',
    rating: 5,
    homeImage: IMAGES.florida,
    homeTitle: 'Coral Gables Courtyard Villa',
  },
];

export const AGENTS: AgentProfile[] = [
  {
    id: 'agent-01',
    name: 'Elena Vance',
    region: 'New York City',
    specialty: 'Townhouses & Gallery Lofts',
    experience: '11 years',
    closedVolume: '$240M closed',
    phone: '+1 (212) 485-0648',
    email: 'elena.vance@realtoestates.com',
    image: IMAGES.nyc,
  },
  {
    id: 'agent-02',
    name: 'Claire Morales',
    region: 'Florida',
    specialty: 'Waterfront & Mediterranean Villas',
    experience: '9 years',
    closedVolume: '$185M closed',
    phone: '+1 (561) 304-9210',
    email: 'claire.morales@realtoestates.com',
    image: IMAGES.florida,
  },
  {
    id: 'agent-03',
    name: 'Julian Park',
    region: 'California',
    specialty: 'Coastal Compounds & Estates',
    experience: '13 years',
    closedVolume: '$310M closed',
    phone: '+1 (415) 890-4418',
    email: 'julian.park@realtoestates.com',
    image: IMAGES.sf,
  },
];
