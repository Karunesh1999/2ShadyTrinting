import { Star } from 'lucide-react';
import { REVIEW_SUMMARY } from '../../data/reviews';

export function RatingSummary() {
  return (
    <div className="rounded-hero border border-brand-border bg-brand-surface p-5 shadow-card">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-red">
            {REVIEW_SUMMARY.sourceLabel}
          </span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-display text-[36px] font-extrabold leading-none text-brand-black">
              {REVIEW_SUMMARY.rating}
            </span>
            <span className="text-sm font-medium text-brand-muted">/ 5.0</span>
          </div>
          <div className="mt-1.5 flex items-center gap-0.5 text-amber-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="mt-1.5 text-[12px] leading-snug text-brand-muted">
            Based on {REVIEW_SUMMARY.totalReviews} verified Google reviews
          </p>
        </div>

        <div className="flex w-[118px] shrink-0 flex-col gap-2">
          <div className="rounded-xl bg-brand-bg px-3 py-2 text-center">
            <span className="block font-display text-[17px] font-extrabold leading-tight text-brand-black">
              {REVIEW_SUMMARY.fiveStarPercentage}
            </span>
            <span className="text-[11px] font-medium text-brand-muted">
              5-Star Reviews
            </span>
          </div>
          <div className="rounded-xl bg-brand-bg px-3 py-2 text-center">
            <span className="block font-display text-[17px] font-extrabold leading-tight text-brand-black">
              {REVIEW_SUMMARY.repeatCustomerPercentage}
            </span>
            <span className="text-[11px] font-medium text-brand-muted">
              Repeat Clients
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
