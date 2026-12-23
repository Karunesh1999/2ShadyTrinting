export interface FaqItem {
  id: string;
  category:
    | 'Window Tinting'
    | 'Paint Protection'
    | 'Auto Detailing'
    | 'Booking & Contact';
  question: string;
  answer: string;
  verifiedSource: 'official' | 'general';
}

export const FAQ_CATEGORIES = [
  'All',
  'Window Tinting',
  'Paint Protection',
  'Auto Detailing',
  'Booking & Contact',
] as const;

export const FAQS: FaqItem[] = [
  {
    id: 'tint-time',
    category: 'Window Tinting',
    question: 'How long does window tinting take?',
    answer:
      'Most passenger vehicles take 2–4 hours depending on the number of windows. We often offer same-day appointments.',
    verifiedSource: 'official',
  },
  {
    id: 'tint-legal',
    category: 'Window Tinting',
    question: 'Is window tinting street legal?',
    answer:
      "Yes — as long as you stay within your state's VLT limits. We'll advise you on the legal limits for Massachusetts and help you choose a compliant shade.",
    verifiedSource: 'official',
  },
  {
    id: 'tint-care',
    category: 'Window Tinting',
    question: 'How do I care for new tint?',
    answer:
      'Avoid rolling windows down for 3–5 days after installation to let the film fully cure. Clean with ammonia-free products only.',
    verifiedSource: 'official',
  },
  {
    id: 'tint-signal',
    category: 'Window Tinting',
    question: 'Will tint interfere with my GPS or phone signal?',
    answer:
      'Our ceramic films are non-metallic and 100% signal-safe. Dye and carbon films are also safe. Only very old metallic films can cause interference.',
    verifiedSource: 'official',
  },
  {
    id: 'tint-warranty',
    category: 'Window Tinting',
    question: 'Do you offer a warranty?',
    answer:
      'Yes — all our window film installations come with a lifetime warranty covering bubbling, peeling, and color change.',
    verifiedSource: 'official',
  },
  {
    id: 'vlt-meaning',
    category: 'Window Tinting',
    question: 'What does VLT percentage mean?',
    answer:
      'VLT (Visible Light Transmission) determines how dark your tint appears. Lower VLT means a darker tint (for example, 5% is Limo Dark while 70% is a light OEM look).',
    verifiedSource: 'official',
  },
  {
    id: 'ppf-vs-ceramic',
    category: 'Paint Protection',
    question: 'What is the difference between Ceramic Coating and PPF?',
    answer:
      'Ceramic coating is a nano-ceramic layer providing 9H hardness, deep gloss, UV resistance, and hydrophobic protection (2–5 year durability). Paint Protection Film (PPF) is a virtually invisible, self-healing urethane film designed to shield high-impact areas from rock chips and road debris.',
    verifiedSource: 'official',
  },
  {
    id: 'detail-pricing',
    category: 'Auto Detailing',
    question: 'How much do auto detailing packages cost?',
    answer:
      'Basic Detail starts at $250 for Cars and $299 for Trucks. Standard Detail starts at $350. Ultra Detail starts at $499. You can add Complete Clay Bar Buff & Wax to any package for +$125.',
    verifiedSource: 'official',
  },
  {
    id: 'booking-confirm',
    category: 'Booking & Contact',
    question: 'How are appointments confirmed?',
    answer:
      "After you submit an appointment request, our team reviews it and confirms your booking by phone or email within 24 hours. Same-day and next-day availability is often offered. A $50 deposit (Cash App, Venmo, or Zelle) is required by the shop to hold a confirmed appointment.",
    verifiedSource: 'official',
  },
  {
    id: 'shop-hours',
    category: 'Booking & Contact',
    question: 'What are your shop hours and location?',
    answer:
      'We are located at 516 Montello St Unit 1, Brockton, MA 02302. Open Monday–Friday 9:00 AM–6:00 PM, Saturday 10:00 AM–4:00 PM, and closed on Sunday.',
    verifiedSource: 'official',
  },
];
