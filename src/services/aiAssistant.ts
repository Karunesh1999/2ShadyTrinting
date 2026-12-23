export interface AiAction {
  label: string;
  route: string;
  variant?: 'primary' | 'secondary';
}

export interface AiResponse {
  text: string;
  actions: AiAction[];
  autoNavigate?: string;
}

interface IntentRule {
  keywords: string[];
  response: string;
  actions: AiAction[];
  autoRoute?: string;
}

const INTENT_RULES: IntentRule[] = [
  {
    keywords: ['book', 'appointment', 'schedule', 'slot', 'reserve', 'booking'],
    response:
      'I can help you book an appointment right away! Choose your service, preferred date, and vehicle details on our booking screen.',
    actions: [
      { label: 'Book Appointment', route: '/appointment', variant: 'primary' },
      { label: 'My Bookings', route: '/my-bookings', variant: 'secondary' },
    ],
    autoRoute: '/appointment',
  },
  {
    keywords: ['my booking', 'my appointments', 'upcoming', 'status', 'booked'],
    response:
      'You can view, manage, or check the status of your scheduled appointments in My Bookings.',
    actions: [
      { label: 'View My Bookings', route: '/my-bookings', variant: 'primary' },
      { label: 'Book New', route: '/appointment', variant: 'secondary' },
    ],
    autoRoute: '/my-bookings',
  },
  {
    keywords: ['quote', 'price', 'cost', 'estimate', 'how much', 'pricing', 'rate'],
    response:
      'Want an instant estimate? Tell us your vehicle type and the service you need in our Quote calculator.',
    actions: [
      { label: 'Get Instant Quote', route: '/quote', variant: 'primary' },
      { label: 'Browse Services', route: '/services', variant: 'secondary' },
    ],
    autoRoute: '/quote',
  },
  {
    keywords: ['tint', 'tinting', 'window', 'ceramic tint', 'carbon', 'uv', 'shade'],
    response:
      'We offer precision-cut Ceramic, Carbon, Dye, and Clear UV window films with a lifetime warranty for maximum heat rejection and privacy.',
    actions: [
      { label: 'Window Tinting Details', route: '/window-tinting', variant: 'primary' },
      { label: 'Get Tint Quote', route: '/quote', variant: 'secondary' },
    ],
    autoRoute: '/window-tinting',
  },
  {
    keywords: ['ppf', 'paint protection', 'ceramic coating', 'coating', 'chip', 'scratch', '9h'],
    response:
      'Protect your paint from rock chips, UV rays, and road debris with our self-healing Paint Protection Film (PPF) and 9H Ceramic Coatings.',
    actions: [
      { label: 'Paint Protection & PPF', route: '/paint-protection', variant: 'primary' },
      { label: 'Book Service', route: '/appointment', variant: 'secondary' },
    ],
    autoRoute: '/paint-protection',
  },
  {
    keywords: ['detail', 'detailing', 'clean', 'interior', 'exterior', 'polish', 'wash', 'steam'],
    response:
      'Our professional auto detailing includes thorough maintenance cleans, multi-stage paint correction, and steam sanitation starting at $250.',
    actions: [
      { label: 'Auto Detailing Packages', route: '/auto-detailing', variant: 'primary' },
      { label: 'Book Detailing', route: '/appointment', variant: 'secondary' },
    ],
    autoRoute: '/auto-detailing',
  },
  {
    keywords: ['enhance', 'enhancement', 'wrap', 'chrome delete', 'caliper', 'headlight', 'tail light'],
    response:
      'Upgrade your vehicle’s look with our Vehicle Enhancement services including trim blackouts, lighting tints, and custom styling.',
    actions: [
      { label: 'Vehicle Enhancement', route: '/vehicle-enhancement', variant: 'primary' },
      { label: 'View Gallery', route: '/gallery', variant: 'secondary' },
    ],
    autoRoute: '/vehicle-enhancement',
  },
  {
    keywords: ['tech', 'repair', 'remote start', 'audio', 'dashcam', 'camera', 'electronics'],
    response:
      'We also handle automotive tech & electronics—from dashcams and remote starters to audio and sensor integrations.',
    actions: [
      { label: 'Tech & Repair', route: '/tech-repair', variant: 'primary' },
      { label: 'Contact Shop', route: '/contact', variant: 'secondary' },
    ],
    autoRoute: '/tech-repair',
  },
  {
    keywords: ['service', 'services', 'offer', 'package', 'all'],
    response:
      'We provide Window Tinting, Paint Protection Film (PPF), Ceramic Coating, Auto Detailing, Vehicle Enhancement, and Tech Repair.',
    actions: [
      { label: 'Explore All Services', route: '/services', variant: 'primary' },
      { label: 'Get a Quote', route: '/quote', variant: 'secondary' },
    ],
    autoRoute: '/services',
  },
  {
    keywords: ['gallery', 'photo', 'photos', 'work', 'project', 'portfolio', 'before', 'after'],
    response:
      'Check out our latest tint, PPF, and detailing transformations in the Gallery.',
    actions: [
      { label: 'Open Gallery', route: '/gallery', variant: 'primary' },
      { label: 'Our Process', route: '/our-process', variant: 'secondary' },
    ],
    autoRoute: '/gallery',
  },
  {
    keywords: ['review', 'reviews', 'rating', 'testimonial', 'feedback', 'experience', 'google'],
    response:
      'We are trusted by Brockton drivers since 1997 with a 4.9/5.0 rating across 518+ verified Google reviews. You can also share your own experience!',
    actions: [
      { label: 'Read & Share Reviews', route: '/reviews', variant: 'primary' },
    ],
    autoRoute: '/reviews',
  },
  {
    keywords: ['process', 'step', 'how it works', 'how do you'],
    response:
      'Our official 4-step process ensures clean, bubble-free results from Vehicle Inspection and Surface Preparation to Precision Installation and Final QC.',
    actions: [
      { label: 'View Our Process', route: '/our-process', variant: 'primary' },
    ],
    autoRoute: '/our-process',
  },
  {
    keywords: ['location', 'address', 'where', 'map', 'directions', 'brockton', 'hours', 'open'],
    response:
      'We are located in Brockton, MA. Open Location for the exact address, map directions, and shop hours.',
    actions: [
      { label: 'Location & Hours', route: '/location', variant: 'primary' },
      { label: 'Contact Us', route: '/contact', variant: 'secondary' },
    ],
    autoRoute: '/location',
  },
  {
    keywords: ['contact', 'call', 'phone', 'email', 'reach', 'message', 'support'],
    response:
      'Need to speak with Jay and the team directly? You can call, message, or reach us from the Contact page.',
    actions: [
      { label: 'Contact Shop', route: '/contact', variant: 'primary' },
    ],
    autoRoute: '/contact',
  },
  {
    keywords: ['faq', 'question', 'warranty', 'legal', 'dark', 'how long'],
    response:
      'Have questions about tint laws, curing time, or lifetime warranties? Our FAQ has all the answers.',
    actions: [
      { label: 'View FAQ', route: '/faq', variant: 'primary' },
    ],
    autoRoute: '/faq',
  },
  {
    keywords: ['about', 'story', 'who', '1997', 'history'],
    response:
      '2Shady Tint & Detail has been serving Brockton drivers since 1997 with premium craftsmanship and lifetime-backed installations.',
    actions: [
      { label: 'About Us', route: '/about', variant: 'primary' },
    ],
    autoRoute: '/about',
  },
  {
    keywords: ['profile', 'account', 'settings', 'privacy', 'home'],
    response:
      'You can manage your profile, preferences, and app settings anytime.',
    actions: [
      { label: 'Open Profile', route: '/profile', variant: 'primary' },
      { label: 'Settings', route: '/settings', variant: 'secondary' },
    ],
    autoRoute: '/profile',
  },
];

const NAV_VERBS = ['open', 'go to', 'take me to', 'show me', 'launch', 'navigate'];

export function processAiQuery(rawQuery: string): AiResponse {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    return {
      text: 'Ask me anything about 2Shady Tint & Detail—or tap a quick action below to jump straight to any feature.',
      actions: [
        { label: 'Book Appointment', route: '/appointment', variant: 'primary' },
        { label: 'Get Quote', route: '/quote', variant: 'secondary' },
        { label: 'Services', route: '/services', variant: 'secondary' },
      ],
    };
  }

  const wantsDirectNav = NAV_VERBS.some((verb) => query.includes(verb));

  for (const rule of INTENT_RULES) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      return {
        text: rule.response,
        actions: rule.actions,
        autoNavigate: wantsDirectNav ? rule.autoRoute : undefined,
      };
    }
  }

  return {
    text: "I'm your 2Shady AI Assistant! I can help you book an appointment, get an instant quote, explore Window Tinting, PPF, Detailing, view our Gallery, or check Reviews. What would you like to do?",
    actions: [
      { label: 'Book Appointment', route: '/appointment', variant: 'primary' },
      { label: 'Get Instant Quote', route: '/quote', variant: 'secondary' },
      { label: 'All Services', route: '/services', variant: 'secondary' },
      { label: 'Gallery', route: '/gallery', variant: 'secondary' },
    ],
  };
}
