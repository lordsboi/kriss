import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ACCESSORIES_CATEGORIES, PARTS_CATEGORIES } from '../data/categories';
import { usePageMeta } from '../hooks/usePageMeta';
import { CategoryItem } from '../types';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';

export function CategoriesPage() {
  usePageMeta(
    'Ford Parts & Accessories Categories | Kriss Auto Ventures',
    'Explore all 12 Ford spare parts departments and 8 automotive accessory categories at Kriss Auto Ventures.'
  );

  const navigate = useNavigate();

  const handlePartsCategory = (cat: CategoryItem) => {
    if (cat.slug === 'automotive-accessories') {
      navigate('/catalog?department=accessories');
      return;
    }
    navigate(`/catalog?department=parts&category=${encodeURIComponent(cat.slug)}`);
  };

  const handleAccessoryCategory = (cat: CategoryItem) => {
    navigate(`/catalog?department=accessories&category=${encodeURIComponent(cat.slug)}`);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#1A1A2E] text-white py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <nav aria-label="Breadcrumb" className="text-xs text-white/65 flex items-center gap-2">
              <Link to="/parts" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">Departments &amp; Categories</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Parts &amp; Accessories Departments
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Select any mechanical, electrical, or styling department below to open filtered
              products in the catalogue.
            </p>
          </div>

          <Link
            to="/catalog"
            className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors shrink-0"
          >
            <span>Open Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-14 bg-[#F4F4F4]/60 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1A1A2E] tracking-tight">
              Ford Spare Parts Departments (12)
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Engine assemblies, transmissions, brainboxes, suspension, braking, and routine service
              components.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTS_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                variant="parts"
                onSelect={handlePartsCategory}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1A1A2E] tracking-tight">
              Ford Accessories Categories (8)
            </h2>
            <p className="text-sm text-[#777777] mt-1">
              Exterior styling, bed protection, cargo racks, wheels, and all-weather floor liners.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACCESSORIES_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                variant="overlay"
                onSelect={handleAccessoryCategory}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
