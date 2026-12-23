import { Link } from 'react-router-dom';
import { Calendar, ExternalLink, Info, MessageSquareQuote } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { RatingSummary } from '../../components/reviews/RatingSummary';
import { REVIEW_SUMMARY, REVIEWS } from '../../data/reviews';
import { BUSINESS } from '../../data/business';

export default function Reviews() {
  return (
    <MainLayout
      headerVariant="secondary"
      title="Customer Reviews"
      subtitle="Trusted by Brockton drivers since 1997"
      showBack={false}
    >
      <div className="space-y-4 px-4 pt-4">
        <RatingSummary />

        {/* Transparency banner when live Google reviews feed is not connected */}
        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-bg text-brand-red">
              <Info className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-[14px] font-bold text-brand-black">
                Verified Google Reviews
              </h2>
              <p className="mt-1 text-[12px] leading-relaxed text-brand-muted">
                {REVIEW_SUMMARY.note}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <a
              href={BUSINESS.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-btn bg-brand-red px-4 py-3 text-[13px] font-bold text-white shadow-button transition hover:bg-brand-red-dark"
            >
              <ExternalLink className="h-4 w-4" />
              Read All {REVIEW_SUMMARY.totalReviews} Reviews on Google
            </a>
            <Link
              to="/appointment"
              className="inline-flex w-full items-center justify-center gap-2 rounded-btn border border-brand-border bg-brand-bg px-4 py-3 text-[13px] font-bold text-brand-black transition hover:bg-neutral-200/70"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Link>
          </div>
        </div>

        {REVIEWS.length > 0 && (
          <div className="space-y-3">
            {REVIEWS.map((r) => (
              <Link
                key={r.id}
                to={`/reviews/${r.id}`}
                className="block rounded-card border border-brand-border bg-brand-surface p-4 shadow-card"
              >
                <p className="font-bold text-brand-black">{r.author}</p>
                <p className="mt-1 text-xs text-brand-muted">{r.text}</p>
              </Link>
            ))}
          </div>
        )}

        <div className="rounded-card border border-brand-border bg-brand-black p-5 text-center text-white">
          <MessageSquareQuote className="mx-auto h-7 w-7 text-brand-red" />
          <h3 className="mt-2 font-display text-[17px] font-extrabold">
            Love Your Results?
          </h3>
          <p className="mt-1 text-[12px] text-neutral-300">
            Your feedback helps other drivers find quality service in Brockton.
          </p>
          <a
            href={BUSINESS.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 inline-flex items-center gap-1.5 rounded-btn bg-white px-4 py-2.5 text-[12px] font-bold text-brand-black transition hover:bg-neutral-100"
          >
            Review on Google
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </MainLayout>
  );
}
