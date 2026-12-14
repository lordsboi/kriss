export type StoreDepartment = 'parts' | 'accessories';

export type ProductCondition = 'New (OEM Spec)' | 'Tokunbo / Tested Used' | 'Aftermarket Performance';

export type AvailabilityStatus = 'In Stock (Lagos)' | 'Available on Enquiry' | 'Limited Stock';

export interface SelectedVehicle {
  year: number;
  make: string;
  model: string;
  trim: string;
  engine: string;
}

export interface VehicleModelConfig {
  id: string;
  make: string;
  model: string;
  years: number[];
  trims: string[];
  engines: string[];
  bodyStyle: string;
  tagline: string;
  image: string;
  imagePosition?: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  department: StoreDepartment;
  description: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  demoRef: string;
  department: StoreDepartment;
  categorySlug: string;
  categoryName: string;
  priceNgn: number | null; // null renders "Request Price"
  condition: ProductCondition;
  availability: AvailabilityStatus;
  shortDescription: string;
  description: string;
  image: string;
  gallery: { src: string; position?: string; caption: string }[];
  imagePosition?: string;
  compatibleModels: string[]; // e.g. ['F-150', 'Ranger'] or ['Universal']
  compatibleYears: [number, number]; // inclusive range
  compatibleEngines?: string[];
  specifications: ProductSpecification[];
  featured?: boolean;
  createdAt: string; // ISO date for newest sorting
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type FulfilmentOption = 'counter-pickup' | 'lagos-dispatch' | 'interstate-waybill';

export interface PromoCodeConfig {
  code: string;
  label: string;
  discountPercent: number;
  description: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: 'default' | 'success' | 'info';
}

export interface FitmentResult {
  status: 'illustrative-match' | 'universal' | 'model-mismatch' | 'year-mismatch' | 'no-vehicle';
  label: string;
  detail: string;
}
