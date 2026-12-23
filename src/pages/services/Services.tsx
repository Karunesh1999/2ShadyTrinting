import { useMemo, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { SearchBar } from '../../components/common/SearchBar';
import { ServiceCategoryFilter } from '../../components/services/ServiceCategoryFilter';
import { ServiceCard } from '../../components/services/ServiceCard';
import { EmptyState } from '../../components/common/EmptyState';
import { SERVICES } from '../../data/services';
import type { ServiceCategoryId } from '../../types/service';

export default function Services() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ServiceCategoryId>('all');

  const filtered = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return SERVICES.filter((s) => {
      const matchCat = category === 'all' || s.category === category;
      if (!matchCat) return false;
      if (terms.length === 0) return true;
      const searchable = [
        s.title,
        s.shortDescription,
        s.fullDescription,
        s.categoryLabel,
        s.badge ?? '',
        ...s.benefits,
        ...s.features,
      ]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
  }, [query, category]);

  return (
    <MainLayout
      headerVariant="secondary"
      title="Our Services"
      subtitle="Tint, protection, detailing & upgrades"
      showBack={false}
    >
      <div className="space-y-4 px-4 pt-4">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search services..."
          ariaLabel="Search services"
        />

        <ServiceCategoryFilter selected={category} onSelect={setCategory} />

        <div className="flex items-center justify-between text-[12px] text-brand-muted">
          <span>
            Showing <strong className="text-brand-black">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'service' : 'services'}
          </span>
          {(query || category !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="font-semibold text-brand-red"
            >
              Reset
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching services"
            description="Try searching with a different keyword or select another category."
          />
        )}
      </div>
    </MainLayout>
  );
}
