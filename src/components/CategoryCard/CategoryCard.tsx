import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CategoryItem } from '../../types';
import { ProductImage } from '../ProductCard/ProductImage';

interface CategoryCardProps {
  category: CategoryItem;
  variant?: 'parts' | 'overlay';
  onSelect: (category: CategoryItem) => void;
}

export function CategoryCard({
  category,
  variant = 'parts',
  onSelect,
}: CategoryCardProps) {
  if (variant === 'overlay') {
    return (
      <button
        type="button"
        onClick={() => onSelect(category)}
        className="group relative aspect-[4/3] rounded-xl overflow-hidden text-left w-full bg-[#1A1A2E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#950740] cursor-pointer"
      >
        <ProductImage
          src={category.image}
          alt={category.name}
          imagePosition={category.imagePosition}
          className="w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/90 via-[#1A1A2E]/35 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white leading-snug">{category.name}</h3>
            <p className="text-xs text-white/75 mt-1 line-clamp-1">{category.description}</p>
          </div>
          <span className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-[#950740] text-white flex items-center justify-center shrink-0 transition-colors">
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className="group bg-white border border-neutral-200/90 rounded-xl overflow-hidden text-left w-full flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#950740]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#950740] cursor-pointer"
    >
      <div className="aspect-[16/10] w-full bg-[#F4F4F4] overflow-hidden">
        <ProductImage
          src={category.image}
          alt={category.name}
          imagePosition={category.imagePosition}
          className="w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-bold text-[#1A1A2E] group-hover:text-[#950740] transition-colors truncate">
            {category.name}
          </h3>
          <p className="text-xs text-[#777777] mt-0.5 line-clamp-1">{category.description}</p>
        </div>
        <ArrowRight
          className="w-4 h-4 text-[#777777] group-hover:text-[#950740] group-hover:translate-x-0.5 transition-all shrink-0"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
