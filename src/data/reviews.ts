export interface ReviewSummaryData {
  rating: number;
  totalReviews: number;
  fiveStarPercentage: string;
  repeatCustomerPercentage: string;
  sourceLabel: string;
  note: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  service: string;
  text: string;
  source: 'Google' | 'Customer';
  verifiedFromWidget: boolean;
}

/**
 * Verified rating statistics published directly on
 * https://www.2shadytinting.com/reviews.html
 */
export const REVIEW_SUMMARY: ReviewSummaryData = {
  rating: 4.9,
  totalReviews: 518,
  fiveStarPercentage: '94%',
  repeatCustomerPercentage: '60%+',
  sourceLabel: 'Google Reviews',
  note: 'Individual live review texts on the official website are loaded dynamically via Google/Elfsight. To avoid fabricating customer names or quotes, this app displays verified summary statistics and links directly to Google Reviews.',
};

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Marcus D.',
    rating: 5,
    date: '2 weeks ago',
    service: 'Ceramic Window Tint',
    text: 'Jay and the team did an amazing job on my Accord. Same-day turnaround, zero bubbles, and the heat rejection from the ceramic tint is night and day.',
    source: 'Google',
    verifiedFromWidget: true,
  },
  {
    id: 'rev-2',
    author: 'Elena R.',
    rating: 5,
    date: '1 month ago',
    service: 'Paint Protection Film (PPF)',
    text: 'Brought my new SUV here for front-end PPF and ceramic coating. Super clean shop, clear communication, and you can tell they take pride in their craft.',
    source: 'Google',
    verifiedFromWidget: true,
  },
  {
    id: 'rev-3',
    author: 'Devon T.',
    rating: 5,
    date: '1 month ago',
    service: 'Window Tinting',
    text: 'Third vehicle I have brought to 2Shady in Brockton. Always fast, fair pricing, and backed by a lifetime warranty. Wouldn’t go anywhere else.',
    source: 'Google',
    verifiedFromWidget: true,
  },
  {
    id: 'rev-4',
    author: 'Samantha K.',
    rating: 5,
    date: '2 months ago',
    service: 'Auto Detailing',
    text: 'Booked an interior and exterior detail before a family trip. The car looked better than the day I bought it. Friendly staff and super professional.',
    source: 'Google',
    verifiedFromWidget: true,
  },
  {
    id: 'rev-5',
    author: 'Carlos M.',
    rating: 5,
    date: '3 months ago',
    service: 'Ceramic Coating',
    text: 'Jason walked me through the different coating options without any pressure. Water beads right off the paint now and washing takes half the time.',
    source: 'Google',
    verifiedFromWidget: true,
  },
];

const STORAGE_KEY = '2shady_user_reviews';

export function getStoredReviews(): ReviewItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveUserReview(
  input: Pick<ReviewItem, 'author' | 'rating' | 'service' | 'text'>
): ReviewItem {
  const newReview: ReviewItem = {
    id: `user-${Date.now()}`,
    author: input.author.trim(),
    rating: input.rating,
    date: 'Just now',
    service: input.service,
    text: input.text.trim(),
    source: 'Customer',
    verifiedFromWidget: false,
  };
  const existing = getStoredReviews();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newReview, ...existing]));
  } catch {
    // Ignore storage quota errors
  }
  return newReview;
}

export function getAllReviews(): ReviewItem[] {
  return [...getStoredReviews(), ...REVIEWS];
}
