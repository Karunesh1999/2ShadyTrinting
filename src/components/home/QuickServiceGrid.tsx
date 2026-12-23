import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { QUICK_SERVICES } from '../../data/services';
import { REVIEW_SUMMARY } from '../../data/reviews';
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

              {/* Clean card footer */}
              <div className="px-1.5 pb-1 pt-3">
                <h3 className="truncate font-display text-[15px] font-extrabold leading-tight text-brand-black">
                  {item.title}
                </h3>

                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-brand-black">
                    <span>{REVIEW_SUMMARY.rating}</span>
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  </p>
                  <span className="shrink-0 rounded-full bg-brand-red/10 px-2 py-0.5 text-[10px] font-bold text-brand-red">
                    {rightMain}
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
