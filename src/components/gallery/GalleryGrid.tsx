import { Link } from 'react-router-dom';
import type { GalleryItem } from '../../types/gallery';

interface GalleryGridProps {
  items: GalleryItem[];
}

export function GalleryGrid({ items }: GalleryGridProps) {
  return (
    <div className="columns-2 gap-3 space-y-3">
      {items.map((item) => {
        const heightClass =
          item.aspect === 'portrait'
            ? 'h-52'
            : item.aspect === 'square'
            ? 'h-40'
            : 'h-32';
        return (
          <Link
            key={item.id}
            to={`/gallery/${item.id}`}
            className="group block break-inside-avoid overflow-hidden rounded-card border border-brand-border bg-brand-surface shadow-card transition hover:shadow-card-hover"
          >
            <div className={`relative w-full overflow-hidden bg-neutral-100 ${heightClass}`}>
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="px-2.5 py-2">
              <p className="truncate text-[12px] font-semibold text-brand-black">
                {item.title}
              </p>
              <p className="truncate text-[10px] text-brand-muted">
                {item.categoryLabel}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
