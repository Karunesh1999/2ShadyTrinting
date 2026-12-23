import { useMemo, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { GalleryFilter } from '../../components/gallery/GalleryFilter';
import { GalleryGrid } from '../../components/gallery/GalleryGrid';
import { EmptyState } from '../../components/common/EmptyState';
import { GALLERY_ITEMS } from '../../data/gallery';
import type { GalleryCategoryId } from '../../types/gallery';

export default function Gallery() {
  const [category, setCategory] = useState<GalleryCategoryId>('all');

  const filtered = useMemo(() => {
    if (category === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <MainLayout
      headerVariant="secondary"
      title="Our Work"
      subtitle="Every Vehicle Tells a Story."
      showBack={false}
    >
      <div className="space-y-4 px-4 pt-4">
        <GalleryFilter selected={category} onSelect={setCategory} />

        <p className="text-[12px] text-brand-muted">
          Showing <strong className="text-brand-black">{filtered.length}</strong>{' '}
          original photos from 2Shady Tinting &amp; Detailing.
        </p>

        {filtered.length > 0 ? (
          <GalleryGrid items={filtered} />
        ) : (
          <EmptyState
            title="No photos in this category"
            description="Select another category to view more original projects."
          />
        )}
      </div>
    </MainLayout>
  );
}
