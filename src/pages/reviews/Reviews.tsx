import { Link } from 'react-router-dom';
import { MainLayout } from '../../components/layout/MainLayout';
import { RatingSummary } from '../../components/reviews/RatingSummary';
import { REVIEWS } from '../../data/reviews';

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
      </div>
    </MainLayout>
  );
}
