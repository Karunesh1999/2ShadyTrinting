export type GalleryCategoryId =
  | 'all'
  | 'window-tinting'
  | 'ceramic-coating'
  | 'paint-protection'
  | 'auto-detailing';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  aspect: 'portrait' | 'landscape' | 'square';
}
