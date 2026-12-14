import {
  AvailabilityStatus,
  CategoryItem,
  Product,
  ProductCondition,
  SelectedVehicle,
  StoreDepartment,
} from '../types';
import { isVehicleCompatible } from './fitment';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'name-asc';

export interface CatalogFilterOptions {
  department?: StoreDepartment | 'all';
  query?: string;
  categorySlug?: string;
  vehicle?: SelectedVehicle | null;
  onlyCompatibleVehicle?: boolean;
  vehicleModelFilter?: string;
  availability?: AvailabilityStatus | 'all';
  condition?: ProductCondition | 'all';
  sort?: SortOption;
}

export function formatNaira(amount: number | null): string {
  if (amount === null) return 'Request Price';
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function matchesSearchQuery(product: Product, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    product.name,
    product.demoRef,
    product.categoryName,
    product.shortDescription,
    product.description,
    ...product.compatibleModels,
  ]
    .join(' ')
    .toLowerCase();

  return query.split(/\s+/).every((token) => haystack.includes(token));
}

export function filterAndSortCatalog(
  products: Product[],
  options: CatalogFilterOptions
): Product[] {
  const {
    department = 'all',
    query = '',
    categorySlug = 'all',
    vehicle = null,
    onlyCompatibleVehicle = false,
    vehicleModelFilter = '',
    availability = 'all',
    condition = 'all',
    sort = 'featured',
  } = options;

  const filtered = products.filter((product) => {
    if (department !== 'all' && product.department !== department) {
      return false;
    }

    if (categorySlug && categorySlug !== 'all') {
      const catMatch =
        product.categorySlug === categorySlug ||
        (categorySlug === 'automotive-accessories' && product.department === 'accessories');
      if (!catMatch) return false;
    }

    if (query.trim() && !matchesSearchQuery(product, query)) {
      return false;
    }

    if (onlyCompatibleVehicle && vehicle && !isVehicleCompatible(product, vehicle)) {
      return false;
    }

    if (vehicleModelFilter) {
      const modelMatch =
        product.compatibleModels.some(
          (m) => m.toLowerCase() === vehicleModelFilter.toLowerCase() || m.toLowerCase() === 'universal'
        );
      if (!modelMatch) return false;
    }

    if (availability !== 'all' && product.availability !== availability) {
      return false;
    }

    if (condition !== 'all' && product.condition !== condition) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc': {
        const priceA = a.priceNgn ?? Number.MAX_SAFE_INTEGER;
        const priceB = b.priceNgn ?? Number.MAX_SAFE_INTEGER;
        return priceA - priceB;
      }
      case 'price-desc': {
        const priceA = a.priceNgn ?? -1;
        const priceB = b.priceNgn ?? -1;
        return priceB - priceA;
      }
      case 'newest':
        return b.createdAt.localeCompare(a.createdAt);
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'featured':
      default: {
        const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        if (featDiff !== 0) return featDiff;
        return b.createdAt.localeCompare(a.createdAt);
      }
    }
  });
}

export interface SearchSuggestionsResult {
  products: Product[];
  categories: CategoryItem[];
}

export function getSearchSuggestions(
  query: string,
  products: Product[],
  categories: CategoryItem[],
  maxProducts = 5,
  maxCategories = 4
): SearchSuggestionsResult {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return { products: [], categories: [] };
  }

  const matchedProducts = products
    .filter((p) => matchesSearchQuery(p, normalized))
    .slice(0, maxProducts);

  const matchedCategories = categories
    .filter(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        c.description.toLowerCase().includes(normalized)
    )
    .slice(0, maxCategories);

  return {
    products: matchedProducts,
    categories: matchedCategories,
  };
}
