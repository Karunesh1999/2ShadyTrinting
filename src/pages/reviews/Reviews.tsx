import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquarePlus, Star, CheckCircle2, X } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { getAllReviews, saveUserReview, type ReviewItem } from '../../data/reviews';

const SERVICE_OPTIONS = [
  'Ceramic Window Tint',
  'Window Tinting',
  'Paint Protection Film (PPF)',
  'Ceramic Coating',
  'Auto Detailing',
];

export default function Reviews() {
  const [reviews, setReviews] = useState<ReviewItem[]>(() => getAllReviews());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [text, setText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;

    const newReview = saveUserReview({ author, rating, service, text });
    setReviews((prev) => [newReview, ...prev]);
    setAuthor('');
    setRating(5);
    setService(SERVICE_OPTIONS[0]);
    setText('');
    setIsFormOpen(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <MainLayout
      headerVariant="secondary"
      title="Customer Reviews"
      subtitle="Trusted by Brockton drivers since 1997"
      showBack
    >
      <div className="space-y-4 px-4 pt-4 pb-6">
        {/* Share Your Experience CTA / Form */}
        <div className="rounded-card border border-brand-border bg-brand-surface p-4 shadow-card">
          {!isFormOpen ? (
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[15px] font-bold text-brand-black">
                  Visited our Brockton shop?
                </h2>
                <p className="mt-0.5 text-[12px] text-brand-muted">
                  Tell us how your tint, PPF, or detail turned out.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-btn bg-brand-red px-3.5 py-2 text-[12px] font-bold text-white transition active:scale-[0.98]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                Share Experience
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[15px] font-bold text-brand-black">
                  Share Your Experience
                </h2>
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  aria-label="Close review form"
                  className="rounded-full p-1 text-brand-muted hover:bg-brand-bg hover:text-brand-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Your Rating
                </label>
                <div className="mt-1.5 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-0.5 text-amber-500 transition hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          star <= rating ? 'fill-current' : 'text-brand-border'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-author"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-brand-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Alex P."
                    className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2 text-[13px] text-brand-black placeholder:text-brand-muted focus:border-brand-red focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-brand-muted"
                  >
                    Service
                  </label>
                  <select
                    id="review-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2 text-[13px] text-brand-black focus:border-brand-red focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-text"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-brand-muted"
                >
                  Your Review
                </label>
                <textarea
                  id="review-text"
                  required
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Share details about the quality, turnaround, or team..."
                  className="mt-1 w-full rounded-xl border border-brand-border bg-brand-bg px-3 py-2 text-[13px] text-brand-black placeholder:text-brand-muted focus:border-brand-red focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="rounded-btn border border-brand-border bg-brand-bg px-3.5 py-2 text-[12px] font-bold text-brand-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-btn bg-brand-red px-4 py-2 text-[12px] font-bold text-white transition active:scale-[0.98]"
                >
                  Submit Review
                </button>
              </div>
            </form>
          )}
        </div>

        {submitted && (
          <div className="flex items-center gap-2 rounded-card border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[12px] font-medium text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Thank you! Your review has been added below.</span>
          </div>
        )}

        {/* Reviews List */}
        {reviews.length > 0 && (
          <div className="space-y-3">
            {reviews.map((r) => (
              <Link
                key={r.id}
                to={`/reviews/${r.id}`}
                className="block rounded-card border border-brand-border bg-brand-surface p-4 shadow-card transition hover:border-brand-red/30"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-[14px] font-bold text-brand-black">
                      {r.author}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] text-brand-muted">{r.date}</span>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-brand-bg px-2.5 py-0.5 text-[10px] font-semibold text-brand-muted">
                    {r.source}
                  </span>
                </div>

                <span className="mt-2.5 inline-block rounded-md bg-brand-bg px-2 py-0.5 text-[11px] font-medium text-brand-charcoal">
                  {r.service}
                </span>

                <p className="mt-2 text-[13px] leading-relaxed text-brand-charcoal">
                  {r.text}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
