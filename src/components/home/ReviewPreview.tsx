import { Link } from 'react-router-dom';
import { ExternalLink, Star } from 'lucide-react';
import { REVIEW_SUMMARY } from '../../data/reviews';
import { BUSINESS } from '../../data/business';
import { SectionHeader } from '../common/SectionHeader';

export function ReviewPreview() {
  return (
    <section className="px-4 pt-6">
      <SectionHeader
        title="Customer Reviews"
        subtitle="Verified rating summary from Google"
        actionLabel="See Reviews"
        actionTo="/reviews"
      />

      <div className="mt-3 rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-2xl bg-brand-bg">
              <span className="font-display text-[20px] font-extrabold leading-none text-brand-black">
                {REVIEW_SUMMARY.rating}
              </span>
              <span className="mt-0.5 text-[10px] font-semibold text-brand-muted">
                / 5.0
              </span>
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-[13px] font-bold text-brand-black">
                {REVIEW_SUMMARY.totalReviews} Google Reviews
              </p>
              <p className="text-[11px] text-brand-muted">
                {REVIEW_SUMMARY.fiveStarPercentage} 5-star ·{' '}
                {REVIEW_SUMMARY.repeatCustomerPercentage} repeat customers
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            to="/reviews"
            className="flex-1 rounded-btn border border-brand-border bg-brand-bg px-3 py-2.5 text-center text-[12px] font-semibold text-brand-black transition hover:bg-neutral-200/70"
          >
            View Reputation
          </Link>
          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn bg-brand-black px-3 py-2.5 text-[12px] font-semibold text-white transition hover:bg-brand-charcoal"
          >
            Google Reviews
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
