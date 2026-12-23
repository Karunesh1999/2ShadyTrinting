import { Link, useParams } from 'react-router-dom';
import { ExternalLink, Star } from 'lucide-react';
import { SecondaryLayout } from '../../components/layout/SecondaryLayout';
import { EmptyState } from '../../components/common/EmptyState';
import { getAllReviews } from '../../data/reviews';
import { BUSINESS } from '../../data/business';

export default function ReviewDetail() {
  const { id } = useParams<{ id: string }>();
  const review = getAllReviews().find((r) => r.id === id);

  if (!review) {
    return (
      <SecondaryLayout title="Review Details" backTo="/reviews">
        <div className="px-4 pt-10">
          <EmptyState
            title="Live Google review"
            description="Individual review text is hosted directly on Google Reviews to keep feedback authentic and verified."
            action={
              <div className="flex flex-col gap-2">
                <a
                  href={BUSINESS.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-btn bg-brand-red px-4 py-2.5 text-[12px] font-bold text-white"
                >
                  Open Google Reviews
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <Link
                  to="/reviews"
                  className="rounded-btn border border-brand-border bg-brand-bg px-4 py-2.5 text-[12px] font-bold text-brand-black"
                >
                  Back to Reviews
                </Link>
              </div>
            }
          />
        </div>
      </SecondaryLayout>
    );
  }

  return (
    <SecondaryLayout title="Review Details" backTo="/reviews">
      <div className="px-4 pt-4">
        <div className="rounded-card border border-brand-border bg-brand-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px] font-bold text-brand-black">
              {review.author}
            </h2>
            <span className="rounded-full bg-brand-bg px-2.5 py-0.5 text-[10px] font-semibold text-brand-muted">
              {review.source}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-0.5 text-amber-500">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <p className="mt-1 text-[11px] text-brand-muted">{review.date}</p>
          <p className="mt-4 text-[14px] leading-relaxed text-brand-charcoal">
            {review.text}
          </p>
        </div>
      </div>
    </SecondaryLayout>
  );
}
