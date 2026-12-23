export type ServiceCategoryId =
  | 'all'
  | 'window-tinting'
  | 'paint-protection'
  | 'auto-detailing'
  | 'vehicle-enhancement'
  | 'tech-repair';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  startingPrice?: string;
  badge?: string;
  benefits: string[];
  features: string[];
  galleryCategories: string[];
  faqIds?: string[];
  routeOverride?: string;
}

export interface TintFilmOption {
  id: string;
  name: string;
  description: string;
  highlights: string[];
  badge?: string;
}

export interface VltShadeOption {
  vlt: number;
  label: string;
  description: string;
  opacity: number;
}

export interface DetailingPackage {
  id: 'basic' | 'standard' | 'ultra';
  name: string;
  badge?: string;
  description: string;
  carPrice: number;
  truckPrice?: number;
  priceLabel: string;
  interiorFeatures: string[];
  exteriorFeatures: string[];
}
