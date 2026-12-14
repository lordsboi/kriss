import React, { useEffect, useMemo, useState } from 'react';
import {
  CarFront,
  LayoutGrid,
  List,
  MessageCircle,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { ALL_CATEGORIES } from '../../data/categories';
import { PRODUCTS } from '../../data/products';
import {
  AvailabilityStatus,
  ProductCondition,
  StoreDepartment,
} from '../../types';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { filterAndSortCatalog, SortOption } from '../../utils/catalog';
import { formatVehicleShort } from '../../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../../utils/whatsapp';
import { ProductCard } from '../ProductCard/ProductCard';

interface CatalogSectionProps {
  department?: StoreDepartment | 'all';
  heading: string;
  subheading: string;
  initialCategory?: string;
  initialQuery?: string;
  initialModelFilter?: string;
}

const PAGE_SIZE = 8;

export function CatalogSection({
  department = 'all',
  heading,
  subheading,
  initialCategory = 'all',
  initialQuery = '',
  initialModelFilter = '',
}: CatalogSectionProps) {
  const { selectedVehicle } = useVehicle();
  const { setVehicleModalOpen } = useUI();

  const [query, setQuery] = useState(initialQuery);
  const [categorySlug, setCategorySlug] = useState(initialCategory);
  const [modelFilter, setModelFilter] = useState(initialModelFilter);
  const [onlyCompatible, setOnlyCompatible] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityStatus | 'all'>('all');
  const [condition, setCondition] = useState<ProductCondition | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setCategorySlug(initialCategory || 'all');
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery || '');
  }, [initialQuery]);

  useEffect(() => {
    setModelFilter(initialModelFilter || '');
  }, [initialModelFilter]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, categorySlug, modelFilter, onlyCompatible, availability, condition, sort, department]);

  const relevantCategories = useMemo(() => {
    if (department === 'all') return ALL_CATEGORIES;
    return ALL_CATEGORIES.filter((c) => c.department === department);
  }, [department]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortCatalog(PRODUCTS, {
        department,
        query,
        categorySlug,
        vehicle: selectedVehicle,
        onlyCompatibleVehicle: onlyCompatible,
        vehicleModelFilter: modelFilter,
        availability,
        condition,
        sort,
      }),
    [department, query, categorySlug, selectedVehicle, onlyCompatible, modelFilter, availability, condition, sort]
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;
  const hasActiveFilters =
    Boolean(query.trim()) ||
    categorySlug !== 'all' ||
    Boolean(modelFilter) ||
    onlyCompatible ||
    availability !== 'all' ||
    condition !== 'all';

  const clearAllFilters = () => {
    setQuery('');
    setCategorySlug('all');
    setModelFilter('');
    setOnlyCompatible(false);
    setAvailability('all');
    setCondition('all');
    setSort('featured');
  };

  const whatsappEmptyUrl = buildWhatsAppEnquiryUrl(
    `Hello Kriss Auto Ventures, I couldn't locate a matching part in the online catalogue${
      query.trim() ? ` for "${query.trim()}"` : ''
    }${selectedVehicle ? ` (Vehicle: ${formatVehicleShort(selectedVehicle)})` : ''}. Please assist.`
  );

  return (
    <section id="catalog" className="py-16 bg-white scroll-mt-28">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
              {heading}
            </h2>
            <p className="text-sm text-[#777777] mt-1.5 max-w-2xl">{subheading}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              data-testid="catalog-result-count"
              className="text-xs font-semibold font-mono-tabular text-[#555555]"
            >
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
            <div className="inline-flex items-center p-1 bg-[#F4F4F4] rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#950740] shadow-xs'
                    : 'text-[#777777] hover:text-[#1A1A2E]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-[#950740] shadow-xs'
                    : 'text-[#777777] hover:text-[#1A1A2E]'
                }`}
              >
                <List className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
          {/* Local Search */}
          <div className="lg:col-span-3 relative">
            <Search
              className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter catalogue or demo ref..."
              aria-label="Filter catalogue by keyword or reference"
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-neutral-300 text-xs sm:text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740]"
            />
          </div>

          {/* Category Select */}
          <div className="lg:col-span-3">
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              aria-label="Filter by category"
              className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-xs sm:text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740]"
            >
              <option value="all">All Categories</option>
              {relevantCategories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Availability Select */}
          <div className="lg:col-span-2">
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityStatus | 'all')}
              aria-label="Filter by availability"
              className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-xs sm:text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740]"
            >
              <option value="all">Any Availability</option>
              <option value="In Stock (Lagos)">In Stock (Lagos)</option>
              <option value="Limited Stock">Limited Stock</option>
              <option value="Available on Enquiry">Available on Enquiry</option>
            </select>
          </div>

          {/* Condition Select */}
          <div className="lg:col-span-2">
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as ProductCondition | 'all')}
              aria-label="Filter by product condition"
              className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-xs sm:text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740]"
            >
              <option value="all">Any Condition</option>
              <option value="New (OEM Spec)">New (OEM Spec)</option>
              <option value="Tokunbo / Tested Used">Tokunbo / Tested Used</option>
              <option value="Aftermarket Performance">Aftermarket Performance</option>
            </select>
          </div>

          {/* Sort Select */}
          <div className="lg:col-span-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-xs sm:text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Vehicle Compatibility Toggle & Active Filter Actions */}
        <div className="pb-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {selectedVehicle ? (
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-[#1A1A2E] font-medium">
                <input
                  type="checkbox"
                  checked={onlyCompatible}
                  onChange={(e) => setOnlyCompatible(e.target.checked)}
                  className="rounded border-neutral-300 accent-[#950740] w-4 h-4"
                />
                <span>
                  Show only illustrative matches for{' '}
                  <strong className="text-[#950740]">{formatVehicleShort(selectedVehicle)}</strong>
                </span>
              </label>
            ) : (
              <button
                type="button"
                onClick={() => setVehicleModalOpen(true)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#950740] hover:underline cursor-pointer"
              >
                <CarFront className="w-4 h-4" aria-hidden="true" />
                <span>Select a Ford vehicle to check illustrative fitment</span>
              </button>
            )}

            {modelFilter && (
              <span className="text-[#555555]">
                Model filter: <strong className="text-[#1A1A2E]">Ford {modelFilter}</strong>{' '}
                <button
                  type="button"
                  onClick={() => setModelFilter('')}
                  className="text-[#950740] hover:underline ml-1 cursor-pointer"
                >
                  (Remove)
                </button>
              </span>
            )}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#777777] hover:text-[#950740] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        {/* Product Results or Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 px-6 rounded-2xl bg-[#F4F4F4] text-center">
            <SlidersHorizontal
              className="w-8 h-8 text-[#950740] mx-auto mb-3 opacity-80"
              aria-hidden="true"
            />
            <h3 className="text-lg font-bold text-[#1A1A2E]">
              Can&apos;t find the part you&apos;re looking for?
            </h3>
            <p className="text-sm text-[#555555] mt-1.5 max-w-md mx-auto">
              Send us an enquiry and our team can help you locate the component.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappEmptyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 rounded-full bg-white border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:border-[#1A1A2E] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        ) : (
          <>
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'
                  : 'space-y-4'
              }
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-7 py-3 rounded-full border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Load More Products ({filteredProducts.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
