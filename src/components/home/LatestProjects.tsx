import { Link } from 'react-router-dom';
import { GALLERY_ITEMS } from '../../data/gallery';
import { SectionHeader } from '../common/SectionHeader';

export function LatestProjects() {
  const featured = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="pt-6">
      <div className="px-4">
        <SectionHeader
          title="Latest Projects"
          subtitle="Real vehicles completed at our Brockton shop"
          actionLabel="View Gallery"
          actionTo="/gallery"
        />
      </div>

      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
        {featured.map((item) => (
          <Link
            key={item.id}
            to={`/gallery/${item.id}`}
            className="group relative h-36 w-36 shrink-0 overflow-hidden rounded-card border border-brand-border bg-neutral-100 shadow-card"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-2.5">
              <span className="text-[11px] font-semibold text-white">
                {item.categoryLabel}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
