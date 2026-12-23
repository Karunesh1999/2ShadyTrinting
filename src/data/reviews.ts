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
  source: 'Google';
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

/**
 * Intentionally empty of fabricated testimonials. Live Google reviews
 * should be connected via Google Places API or the shop's Elfsight widget
 * when a backend is configured.
 */
export const REVIEWS: ReviewItem[] = [];
