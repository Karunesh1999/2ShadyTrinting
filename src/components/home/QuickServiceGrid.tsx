import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { QUICK_SERVICES } from '../../data/services';
import { REVIEW_SUMMARY } from '../../data/reviews';
import { BUSINESS } from '../../data/business';
import { SectionHeader } from '../common/SectionHeader';

export function QuickServiceGrid() {
  return (
    <section className="pt-6">
      <div className="px-4">
        <SectionHeader
          title="Popular Services"
          actionLabel="See All"
          actionTo="/services"
        />
      </div>

      <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2">
        {QUICK_SERVICES.map((item) => {
          const rightMain =
            'price' in item && item.price
              ? item.price
              : 'badge' in item && item.badge
              ? item.badge
              : 'View';
          const rightSub = 'price' in item && item.price ? 'starting' : 'service';

          return (
            <Link
              key={item.id}
              to={item.to}
              className="group w-[264px] shrink-0 snap-start rounded-[20px] border border-brand-border bg-brand-surface p-2.5 shadow-card transition hover:border-brand-red/30 hover:shadow-card-hover active:scale-[0.99]"
            >
              {/* Inner rounded automotive image */}
              <div className="relative h-[142px] w-full overflow-hidden rounded-[14px] bg-neutral-100">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Clean two-column card footer matching reference */}
              <div className="flex items-end justify-between gap-2 px-1.5 pb-1 pt-3">
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-display text-[15px] font-extrabold leading-tight text-brand-black">
                    {item.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 truncate text-[11px] font-medium text-brand-muted">
                    <MapPin className="h-3 w-3 shrink-0 text-brand-success" />
                    <span className="truncate">{BUSINESS.cityState}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-brand-black">
                    <span>{REVIEW_SUMMARY.rating}</span>
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <span className="font-normal text-brand-muted">
                      ({REVIEW_SUMMARY.totalReviews} reviews)
                    </span>
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="block font-display text-[13px] font-extrabold leading-tight text-brand-red">
                    {rightMain}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-medium text-brand-muted">
                    {rightSub}
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
