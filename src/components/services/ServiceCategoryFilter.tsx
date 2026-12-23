import { SERVICE_CATEGORIES } from '../../data/services';
import type { ServiceCategoryId } from '../../types/service';

interface ServiceCategoryFilterProps {
  selected: ServiceCategoryId;
  onSelect: (category: ServiceCategoryId) => void;
}

export function ServiceCategoryFilter({
  selected,
  onSelect,
}: ServiceCategoryFilterProps) {
  return (
    <div
      className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Service categories"
    >
      {SERVICE_CATEGORIES.map((cat) => {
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
            {cat.shortLabel}
          </button>
        );
      })}
    </div>
  );
}
