import { GALLERY_CATEGORIES } from '../../data/gallery';
import type { GalleryCategoryId } from '../../types/gallery';

interface GalleryFilterProps {
  selected: GalleryCategoryId;
  onSelect: (category: GalleryCategoryId) => void;
}

export function GalleryFilter({ selected, onSelect }: GalleryFilterProps) {
  return (
    <div
      className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Gallery categories"
    >
      {GALLERY_CATEGORIES.map((cat) => {
        const active = selected === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(cat.id)}
            className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-semibold transition ${
              active
                ? 'bg-brand-red text-white shadow-sm'
                : 'border border-brand-border bg-brand-surface text-brand-charcoal hover:border-brand-red/30'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
