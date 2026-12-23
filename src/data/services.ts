import { ASSETS } from './assets';
import type {
  DetailingPackage,
  ServiceCategory,
  ServiceItem,
  TintFilmOption,
  VltShadeOption,
} from '../types/service';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'all',
    label: 'All',
    shortLabel: 'All',
    description: 'Every service offered at our Brockton shop.',
  },
  {
    id: 'window-tinting',
    label: 'Window Tinting',
    shortLabel: 'Tinting',
    description: 'Automotive, nano-ceramic, UV, and commercial window films.',
  },
  {
    id: 'paint-protection',
    label: 'Paint Protection',
    shortLabel: 'Protection',
    description: 'Ceramic coatings, paint correction, and self-healing PPF.',
  },
  {
    id: 'auto-detailing',
    label: 'Auto Detailing',
    shortLabel: 'Detailing',
    description: 'Interior deep cleaning and exterior restoration packages.',
  },
  {
    id: 'vehicle-enhancement',
    label: 'Vehicle Enhancement',
    shortLabel: 'Enhancement',
    description: 'Vinyl graphics, decals, rebadging, headlights, and wheel repair.',
  },
  {
    id: 'tech-repair',
    label: 'Tech & Repair',
    shortLabel: 'Tech & Repair',
    description: 'Remote start, paintless dent removal, and undercoating.',
  },
];

export const TINT_FILM_OPTIONS: TintFilmOption[] = [
  {
    id: 'standard-dye',
    name: 'Standard Dye Film',
    description:
      'Entry-level tinting with a clean look. Great for privacy and basic heat reduction at an accessible price point.',
    highlights: ['Privacy', 'Heat Reduction', 'Budget-Friendly'],
  },
  {
    id: 'carbon',
    name: 'Carbon Film',
    description:
      "A step up in heat rejection and color stability. Carbon film won't fade over time and delivers a rich, matte appearance.",
    highlights: ['No Fading', 'Better Heat Block', 'Matte Finish'],
  },
  {
    id: 'ceramic',
    name: 'Ceramic Tint',
    badge: 'Most Popular',
    description:
      "Our top performer. Nano-ceramic technology rejects up to 60% of solar heat while maintaining crystal clarity — and it's completely signal-safe.",
    highlights: ['Best Heat Rejection', 'Signal Safe', 'Maximum Clarity'],
  },
  {
    id: 'clear-uv',
    name: 'Clear UV Film',
    description:
      'Invisible protection for those who want UV blocking and heat rejection without any visible tint. Popular for windshields and front windows.',
    highlights: ['Invisible', 'UV Block', 'Windshield Safe'],
  },
];

export const VLT_SHADE_OPTIONS: VltShadeOption[] = [
  { vlt: 70, label: '70%', description: 'Light / OEM Look', opacity: 0.25 },
  { vlt: 50, label: '50%', description: 'Medium', opacity: 0.42 },
  { vlt: 35, label: '35%', description: 'Dark', opacity: 0.6 },
  { vlt: 20, label: '20%', description: 'Very Dark', opacity: 0.76 },
  { vlt: 5, label: '5%', description: 'Limo Dark', opacity: 0.9 },
];

export const DETAILING_PACKAGES: DetailingPackage[] = [
  {
    id: 'basic',
    name: 'Basic Detail',
    description:
      'A thorough clean covering all essential interior and exterior surfaces — perfect for routine maintenance.',
    carPrice: 250,
    truckPrice: 299,
    priceLabel: '$250 (Cars) · $299 (Trucks)',
    interiorFeatures: [
      'Vacuum all surfaces',
      'Wipe dash & console',
      'Interior window cleaning',
      'Door jamb wipe-down',
    ],
    exteriorFeatures: [
      'Hand wash & dry',
      'Wheel & tire cleaning',
      'Exterior glass cleaning',
      'Ceramic wax (for Cars)',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Detail',
    badge: 'Popular',
    description:
      'Everything in Basic, plus deep interior cleaning and paint decontamination for a thorough refresh inside and out.',
    carPrice: 350,
    priceLabel: '$350',
    interiorFeatures: [
      'Everything in Basic',
      'Carpet & mat shampoo',
      'Leather/fabric seat cleaning',
      'Full deodorize',
      'Air vent detailing',
    ],
    exteriorFeatures: [
      'Everything in Basic',
      'Clay bar decontamination',
      'One-stage polish',
      'Tire dressing',
      'Trim restoration',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra Detail',
    badge: 'Best Value',
    description:
      'Our most comprehensive package — full paint correction, ceramic sealant, steam sanitation, and everything in between.',
    carPrice: 499,
    priceLabel: '$499',
    interiorFeatures: [
      'Everything in Standard',
      'Headliner cleaning',
      'Steam sanitation',
      'Odor elimination',
      'Engine bay detail',
    ],
    exteriorFeatures: [
      'Everything in Standard',
      'Paint decontamination wash',
      'Multi-stage paint correction',
      'Ceramic sealant coat',
    ],
  },
];

export const DETAILING_ADDON = {
  title: 'Complete Clay Bar Buff & Wax',
  price: 125,
  priceLabel: '+$125',
  description: 'Can be added to any detailing package.',
};

export const SERVICES: ServiceItem[] = [
  // Window Tinting
  {
    id: 'window-tinting',
    slug: 'window-tinting',
    title: 'Car Window Tinting',
    category: 'window-tinting',
    categoryLabel: 'Window Tinting',
    shortDescription:
      'Precision-cut window film professionally applied to reduce heat, block UV rays, and add lasting privacy.',
    fullDescription:
      'Precision-cut window film professionally applied to all vehicle glass. Reduce heat, block UV rays, and add a sleek look that lasts — backed by a lifetime warranty.',
    image: ASSETS.windowTinting.mercedesDarkTint,
    imageAlt: 'Black Mercedes sedan with dark tinted windows installed by 2Shady Tinting',
    badge: 'Lifetime Warranty',
    benefits: [
      'Up to 60% solar heat blocked',
      '99% UV rays eliminated',
      'Enhanced privacy & security',
      'Safer, glare-reduced driving',
    ],
    features: [
      'All vehicle types (cars, trucks, SUVs)',
      'Multiple VLT shade options (70%, 50%, 35%, 20%, 5%)',
      'Heat & UV rejection',
      'Bubble-free installation',
      'Lifetime warranty',
    ],
    galleryCategories: ['window-tinting'],
    faqIds: ['tint-time', 'tint-legal', 'tint-care', 'tint-signal', 'tint-warranty'],
    routeOverride: '/window-tinting',
  },
  {
    id: 'ceramic-tint',
    slug: 'ceramic-tinting',
    title: 'Ceramic Film Tinting',
    category: 'window-tinting',
    categoryLabel: 'Window Tinting',
    shortDescription:
      'Top-of-the-line nano-ceramic film for maximum heat rejection and crystal clarity with zero signal interference.',
    fullDescription:
      'Our top-of-the-line nano-ceramic film delivers maximum heat rejection and crystal clarity — with zero signal interference for GPS, phone, and Bluetooth.',
    image: ASSETS.windowTinting.tint0638,
    imageAlt: 'Window tinting result at 2Shady Tinting in Brockton, MA',
    badge: 'Premium',
    benefits: [
      'Maximum heat rejection without dark limo shade',
      'Non-metallic and 100% signal-safe',
      'Color-stable — never fades purple',
    ],
    features: [
      'Up to 60% heat rejection',
      '99%+ UV blocking',
      'GPS & Bluetooth safe',
      'Color-stable — never fades purple',
      'Lifetime warranty',
    ],
    galleryCategories: ['window-tinting'],
    faqIds: ['tint-signal', 'tint-warranty', 'tint-time'],
  },
  {
    id: 'glare-reduction',
    slug: 'glare-reduction',
    title: 'Glare Reduction',
    category: 'window-tinting',
    categoryLabel: 'Window Tinting',
    shortDescription:
      'Specialized films that cut harsh glare from sunlight and oncoming headlights for safer driving.',
    fullDescription:
      'Specialized automotive window films that cut harsh glare from sunlight and oncoming headlights — making every drive safer and more comfortable.',
    image: ASSETS.windowTinting.tint0091,
    imageAlt: 'Glare reducing automotive window tint by 2Shady Tinting',
    benefits: [
      'Reduces eye strain & driving fatigue',
      'Clearer daytime and nighttime visibility',
    ],
    features: [
      'Works on all vehicle glass',
      'Compatible with all tint shades',
      'Clear or tinted options available',
    ],
    galleryCategories: ['window-tinting'],
    faqIds: ['tint-legal', 'tint-warranty'],
  },
  {
    id: 'uv-protection',
    slug: 'uv-protection',
    title: 'UV Protection Film',
    category: 'window-tinting',
    categoryLabel: 'Window Tinting',
    shortDescription:
      'Block up to 99% of harmful UV-A and UV-B rays that damage skin and fade your vehicle interior.',
    fullDescription:
      "Block up to 99% of harmful UV-A and UV-B radiation that damages skin and fades your vehicle's interior — available in invisible clear film.",
    image: ASSETS.windowTinting.tint0761,
    imageAlt: 'UV protection window tint installed by 2Shady Tinting',
    benefits: [
      'Protects passengers from UV exposure',
      'Prevents dashboard & seat fading and cracking',
    ],
    features: [
      'Available as clear (invisible) film',
      'Windshield-safe formula',
      '99%+ UV blocking',
    ],
    galleryCategories: ['window-tinting'],
    faqIds: ['tint-legal', 'tint-care'],
  },
  {
    id: 'commercial-tinting',
    slug: 'commercial-tinting',
    title: 'Commercial Tinting',
    category: 'window-tinting',
    categoryLabel: 'Window Tinting',
    shortDescription:
      'Fleet vehicles, storefronts, office buildings, and residential window film with free quotes.',
    fullDescription:
      'We tint fleets, company vehicles, and commercial properties. Ask about volume pricing and scheduling for business clients.',
    image: ASSETS.windowTinting.tint4006,
    imageAlt: 'Commercial and fleet window tinting by 2Shady Tinting',
    benefits: [
      'Volume pricing for fleets and businesses',
      'Heat and UV control for offices & storefronts',
    ],
    features: [
      'Fleet vehicle tinting',
      'Storefronts & office buildings',
      'Residential window film',
      'Free commercial quotes',
    ],
    galleryCategories: ['window-tinting'],
  },

  // Paint Protection
  {
    id: 'ceramic-coating',
    slug: 'ceramic-coating',
    title: 'Ceramic Coating',
    category: 'paint-protection',
    categoryLabel: 'Paint Protection',
    shortDescription:
      'Hydrophobic 9H nano-ceramic protection that bonds to your paint for deep gloss and 2–5 year durability.',
    fullDescription:
      'A professionally applied nano-ceramic layer that bonds to your paint, creating a hydrophobic, scratch-resistant shell with a deep, glossy finish.',
    image: ASSETS.ceramicCoating.redGloss,
    imageAlt: 'Glossy red car with ceramic coating and paint protection at 2Shady Tinting',
    badge: 'Most Popular',
    benefits: [
      '9H hardness surface protection',
      'Self-cleaning hydrophobic effect',
      'UV & oxidation resistance',
      'Deep gloss enhancement',
    ],
    features: [
      '9H hardness surface protection',
      'Hydrophobic water beading',
      'UV & oxidation resistance',
      '2–5 year durability',
      'Deep gloss enhancement',
    ],
    galleryCategories: ['ceramic-coating', 'paint-protection'],
    faqIds: ['ppf-vs-ceramic', 'booking-confirm'],
  },
  {
    id: 'paint-correction',
    slug: 'paint-correction',
    title: 'Paint Correction',
    category: 'paint-protection',
    categoryLabel: 'Paint Protection',
    shortDescription:
      'Multi-stage machine polishing to remove swirl marks, fine scratches, water spots, and oxidation.',
    fullDescription:
      'Our multi-stage machine polishing process removes swirl marks, fine scratches, water spots, and oxidation — restoring your paint to a mirror finish.',
    image: ASSETS.paintProtection.ppf0300,
    imageAlt: 'Vehicle paint correction and gloss restoration at 2Shady Tinting',
    benefits: [
      'Restores original clarity & gloss',
      'Eliminates oxidation & water spots',
      'Ideal prep service before ceramic coating',
    ],
    features: [
      'Single or multi-stage correction',
      'Removes swirl marks & scratches',
      'Eliminates oxidation & water spots',
      'Recommended before ceramic coating',
    ],
    galleryCategories: ['paint-protection', 'ceramic-coating'],
  },
  {
    id: 'paint-protection-film',
    slug: 'paint-protection-film',
    title: 'Paint Protection Film (PPF)',
    category: 'paint-protection',
    categoryLabel: 'Paint Protection',
    shortDescription:
      'Virtually invisible self-healing urethane film shielding high-impact areas from rock chips.',
    fullDescription:
      'A virtually invisible urethane film applied to high-impact areas. Self-healing technology means minor scratches and swirl marks disappear on their own.',
    image: ASSETS.paintProtection.ppfInstall,
    imageAlt: 'Paint Protection Film installation at 2Shady Tinting',
    badge: 'Self-Healing',
    benefits: [
      'Rock chip & road debris protection',
      'Self-healing top coat',
      'Preserves factory paint finish',
    ],
    features: [
      'Self-healing top coat',
      'Rock chip & road debris protection',
      'Gloss or matte finish available',
      'Covers hood, bumper, mirrors',
      'Full-body wraps available',
    ],
    galleryCategories: ['paint-protection'],
    faqIds: ['ppf-vs-ceramic'],
  },

  // Auto Detailing
  {
    id: 'auto-detailing',
    slug: 'auto-detailing',
    title: 'Auto Detailing Packages',
    category: 'auto-detailing',
    categoryLabel: 'Auto Detailing',
    shortDescription:
      'Interior deep cleaning and exterior wash, polish, and ceramic sealant packages from $250.',
    fullDescription:
      'Restore your vehicle to showroom condition with our Basic, Standard, and Ultra interior and exterior detailing packages — plus optional Clay Bar Buff & Wax (+$125).',
    image: ASSETS.detailing.blackLexus,
    imageAlt: 'Freshly washed black Lexus sedan after a full auto detail at 2Shady Tinting',
    startingPrice: 'From $250',
    benefits: [
      'Packages for every vehicle size and budget',
      'Deep interior cleaning and deodorizing',
      'Exterior decontamination and gloss protection',
    ],
    features: [
      'Basic Detail: $250 (Cars) · $299 (Trucks)',
      'Standard Detail: $350',
      'Ultra Detail: $499',
      'Add-On: Complete Clay Bar Buff & Wax (+$125)',
    ],
    galleryCategories: ['auto-detailing'],
    faqIds: ['detail-pricing', 'booking-confirm'],
    routeOverride: '/auto-detailing',
  },

  // Vehicle Enhancement
  {
    id: 'vinyl-wraps',
    slug: 'vinyl-wraps',
    title: 'Vinyl Graphics',
    category: 'vehicle-enhancement',
    categoryLabel: 'Vehicle Enhancement',
    shortDescription:
      'Full & partial wraps, custom stripes, and vinyl graphics without permanent paint changes.',
    fullDescription:
      "Professional application and removal of vinyl wraps, stripes, and custom graphics. Transform your vehicle's look without permanent paint changes.",
    image: ASSETS.vehicles.mustangGraphics,
    imageAlt: 'Yellow Ford Mustang with custom black vinyl hood graphics applied by 2Shady Tinting',
    benefits: [
      'Transform your look without repainting',
      'Clean removal with no paint damage',
    ],
    features: [
      'Full & partial wraps',
      'Custom stripe & decal application',
      'Clean removal — no paint damage',
      'Matte, gloss, or satin finishes',
    ],
    galleryCategories: ['paint-protection', 'auto-detailing'],
  },
  {
    id: 'custom-decals',
    slug: 'custom-decals',
    title: 'Custom Decals',
    category: 'vehicle-enhancement',
    categoryLabel: 'Vehicle Enhancement',
    shortDescription:
      'Custom cut decals for personal vehicles, business branding, and promotional fleet lettering.',
    fullDescription:
      'Design and install custom cut decals for personal vehicles, business branding, or promotional purposes.',
    image: ASSETS.vehicles.mustangGraphics,
    imageAlt: 'Custom vinyl decal installation at 2Shady Tinting',
    benefits: [
      'Personal or business branding',
      'Durable interior & exterior application',
    ],
    features: [
      'Custom sizing & shapes',
      'Full-color printing available',
      'Interior & exterior applications',
      'Business fleet lettering',
    ],
    galleryCategories: ['auto-detailing'],
  },
  {
    id: 'automotive-rebadging',
    slug: 'automotive-rebadging',
    title: 'Automotive Rebadging',
    category: 'vehicle-enhancement',
    categoryLabel: 'Vehicle Enhancement',
    shortDescription:
      'Factory badge removal or custom emblem installation with paintwork-safe adhesive removal.',
    fullDescription:
      'Remove factory badges and emblems or install custom replacements for a cleaner, personalized look.',
    image: ASSETS.detailing.detail0393,
    imageAlt: 'Clean vehicle exterior finish at 2Shady Tinting',
    benefits: [
      'Cleaner, personalized exterior aesthetic',
      'Safe adhesive removal protects your paint',
    ],
    features: [
      'Factory badge removal',
      'Custom emblem installation',
      'Paintwork-safe adhesive removal',
      'OEM or aftermarket badges',
    ],
    galleryCategories: ['auto-detailing'],
  },
  {
    id: 'headlight-restoration',
    slug: 'headlight-restoration',
    title: 'Headlight Restoration',
    category: 'vehicle-enhancement',
    categoryLabel: 'Vehicle Enhancement',
    shortDescription:
      'Restore yellowed, hazy, or oxidized lenses to crystal clarity with a UV-protective sealant.',
    fullDescription:
      "Restore yellowed, hazy, or oxidized headlight lenses to crystal-clear clarity — improving visibility and your vehicle's appearance.",
    image: ASSETS.detailing.detail3590,
    imageAlt: 'Restored automotive finish at 2Shady Tinting',
    benefits: [
      'Improves nighttime visibility and safety',
      'Fraction of full headlight replacement cost',
    ],
    features: [
      'Removes oxidation & yellowing',
      'Multi-stage sanding & polishing',
      'UV-protective sealant applied',
      'Fraction of replacement cost',
    ],
    galleryCategories: ['auto-detailing'],
  },
  {
    id: 'wheel-repair',
    slug: 'wheel-repair',
    title: 'Wheel Repair & Refinishing',
    category: 'vehicle-enhancement',
    categoryLabel: 'Vehicle Enhancement',
    shortDescription:
      'Curb rash repair, scratch removal, OEM finish restoration, and custom color matching.',
    fullDescription:
      'Repair curb rash, scratches, and cosmetic damage to your wheels. Restore factory finish or go custom with color matching.',
    image: ASSETS.detailing.detail10C2,
    imageAlt: 'Vehicle wheel and exterior detailing at 2Shady Tinting',
    benefits: [
      'Fixes curb rash and cosmetic damage',
      'OEM finish or custom color matching',
    ],
    features: [
      'Curb rash & scratch repair',
      'Custom color matching',
      'OEM finish restoration',
      'All wheel types & sizes',
    ],
    galleryCategories: ['auto-detailing'],
  },

  // Tech & Repair
  {
    id: 'remote-start',
    slug: 'remote-start',
    title: 'Remote Start Installation',
    category: 'tech-repair',
    categoryLabel: 'Tech & Repair',
    shortDescription:
      'Start and warm up your car from a distance — essential for New England winters.',
    fullDescription:
      'Add the convenience of remote start to any vehicle. Start and warm up your car from a distance — especially valuable in New England winters.',
    image: ASSETS.vehicles.truckUnderglow,
    imageAlt: 'Pickup truck with custom lighting outside 2Shady Tinting',
    benefits: [
      'Warm up your vehicle before stepping outside',
      'Professional wiring that preserves warranties',
    ],
    features: [
      'Compatible with most makes & models',
      'OEM-integration available',
      'Key fob or smartphone control',
      'Professional wiring — no voided warranties',
    ],
    galleryCategories: ['window-tinting'],
  },
  {
    id: 'paintless-dent-removal',
    slug: 'paintless-dent-removal',
    title: 'Paintless Dent Removal',
    category: 'tech-repair',
    categoryLabel: 'Tech & Repair',
    shortDescription:
      'Remove minor dents and dings without repainting while preserving factory finish.',
    fullDescription:
      'Remove minor dents and dings without repainting using our specialized PDR tools. Preserves your original factory finish and resale value.',
    image: ASSETS.paintProtection.ppf0784,
    imageAlt: 'Clean body panel finish after work at 2Shady Tinting',
    benefits: [
      'Preserves original factory paint & resale value',
      'Faster and more affordable than a body shop',
    ],
    features: [
      'No filler or repainting needed',
      'Preserves factory paint & finish',
      'Door dings, hail damage, minor dents',
      'Faster & more affordable than body shop',
    ],
    galleryCategories: ['paint-protection'],
  },
  {
    id: 'auto-undercoating',
    slug: 'auto-undercoating',
    title: 'Auto Undercoating',
    category: 'tech-repair',
    categoryLabel: 'Tech & Repair',
    shortDescription:
      'Rubberized undercarriage coating guarding against rust, corrosion, road salt, and moisture.',
    fullDescription:
      'Protective rubberized coating applied to the undercarriage of your vehicle — guards against rust, corrosion, road salt, and moisture.',
    image: ASSETS.paintProtection.ppf0737,
    imageAlt: 'Protected vehicle at 2Shady Tinting in Brockton, MA',
    benefits: [
      'Guards against New England road salt & rust',
      'Subtle road noise dampening effect',
    ],
    features: [
      'Rust & corrosion prevention',
      'Road salt protection',
      'Sound dampening effect',
      'New or existing vehicles',
    ],
    galleryCategories: ['paint-protection'],
  },
  {
    id: 'truck-undercoating',
    slug: 'truck-undercoating',
    title: 'Truck Undercoating',
    category: 'tech-repair',
    categoryLabel: 'Tech & Repair',
    shortDescription:
      'Heavy-duty undercoating formulated specifically for work trucks and larger vehicles.',
    fullDescription:
      'Heavy-duty undercoating formulated specifically for trucks and larger vehicles that take on tougher conditions and rougher terrain.',
    image: ASSETS.vehicles.truckUnderglow,
    imageAlt: 'Pickup truck outside the 2Shady Tinting shop',
    benefits: [
      'Full frame & undercarriage protection',
      'Built for work trucks & off-road terrain',
    ],
    features: [
      'Heavy-duty formulation',
      'Full undercarriage coverage',
      'Protects frame & panels',
      'Ideal for work trucks & off-road vehicles',
    ],
    galleryCategories: ['paint-protection'],
  },
];

export const QUICK_SERVICES = [
  {
    id: 'window-tinting',
    title: 'Window Tinting',
    subtitle: 'Ceramic, Carbon & Dye films',
    badge: 'Lifetime Warranty',
    image: ASSETS.windowTinting.mercedesDarkTint,
    to: '/window-tinting',
  },
  {
    id: 'paint-protection',
    title: 'Paint Protection',
    subtitle: 'Ceramic Coating & PPF',
    badge: '9H Protection',
    image: ASSETS.ceramicCoating.redGloss,
    to: '/paint-protection',
  },
  {
    id: 'auto-detailing',
    title: 'Auto Detailing',
    subtitle: 'Interior & exterior care',
    price: 'From $250',
    image: ASSETS.detailing.blackLexus,
    to: '/auto-detailing',
  },
  {
    id: 'vehicle-enhancement',
    title: 'Vehicle Enhancement',
    subtitle: 'Wraps, decals & wheels',
    badge: 'Custom',
    image: ASSETS.vehicles.mustangGraphics,
    to: '/vehicle-enhancement',
  },
] as const;

export const QUOTE_SERVICE_OPTIONS = [
  'Window Tinting',
  'Ceramic Tinting',
  'Paint Protection',
  'Ceramic Coating',
  'Paint Correction',
  'Auto Detailing',
  'Vinyl Wraps',
  'Vehicle Enhancement',
  'Tech & Repair',
  'Other',
] as const;

export const APPOINTMENT_SERVICE_OPTIONS = [
  'Car Window Tinting',
  'Ceramic Film Tinting',
  'Glare Reduction',
  'UV Protection Film',
  'Commercial / Residential Tinting',
  'Ceramic Coating',
  'Paint Correction',
  'Paint Protection Film (PPF)',
  'Auto Undercoating',
  'Truck Undercoating',
  'Basic Detail',
  'Standard Detail',
  'Ultra Detail',
  'Vinyl Graphics / Wrap',
  'Custom Decals',
  'Automotive Rebadging',
  'Headlight Restoration',
  'Wheel Repair & Refinishing',
  'Remote Start Installation',
  'Paintless Dent Removal',
  'Other / Not Sure',
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
