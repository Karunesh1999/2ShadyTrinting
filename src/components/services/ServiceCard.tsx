import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ServiceItem } from '../../types/service';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const destination = service.routeOverride ?? `/services/${service.slug}`;

  return (
    <Link
      to={destination}
      className="group flex flex-col overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card transition hover:border-brand-red/30 hover:shadow-card-hover"
    >
      <div className="relative h-36 w-full overflow-hidden bg-neutral-100">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-full bg-brand-black/80 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
            {service.categoryLabel}
          </span>
          {service.badge && (
            <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold text-white">
              {service.badge}
            </span>
          )}
        </div>
        {service.startingPrice && (
          <span className="absolute bottom-2.5 right-3 rounded-full bg-brand-surface/95 px-2.5 py-0.5 text-[11px] font-bold text-brand-black shadow-sm">
            {service.startingPrice}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[16px] font-bold text-brand-black">{service.title}</h3>

        <div className="mt-4 flex items-center justify-between border-t border-brand-border/70 pt-3">
          <span className="text-[12px] font-bold text-brand-red">
            View Details
          </span>
          <ChevronRight className="h-4 w-4 text-brand-red transition group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
