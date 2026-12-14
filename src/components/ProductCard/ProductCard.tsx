import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatNaira } from '../../utils/catalog';
import { checkProductFitment } from '../../utils/fitment';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  viewMode?: 'grid' | 'list';
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const { selectedVehicle } = useVehicle();
  const { addToCart, savedProductIds, toggleSavedProduct } = useCart();
  const { setQuickViewProductId, pushToast } = useUI();

  const fitment = checkProductFitment(product, selectedVehicle);
  const isSaved = savedProductIds.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    pushToast({
      title: 'Added to Cart',
      description: `${product.name} (${product.demoRef})`,
      tone: 'success',
    });
  };

  const handleToggleSave = () => {
    const saved = toggleSavedProduct(product.id);
    pushToast({
      title: saved ? 'Saved for Later' : 'Removed from Saved',
      description: product.name,
      tone: 'info',
    });
  };

  const renderFitmentLine = () => {
    if (fitment.status === 'no-vehicle') {
      return (
        <p className="text-xs text-[#777777] truncate">
          Fits: {product.compatibleModels.slice(0, 3).join(', ')}
          {product.compatibleModels.length > 3 ? ` +${product.compatibleModels.length - 3}` : ''} (
          {product.compatibleYears[0]}–{product.compatibleYears[1]})
        </p>
      );
    }

    if (fitment.status === 'illustrative-match' || fitment.status === 'universal') {
      return (
        <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{fitment.label}</span>
        </p>
      );
    }

    return (
      <p className="flex items-center gap-1.5 text-xs font-medium text-[#950740]">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{fitment.label}</span>
      </p>
    );
  };

  if (viewMode === 'list') {
    return (
      <article className="bg-white border border-neutral-200 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row">
        <Link
          to={`/product/${product.id}`}
          className="sm:w-64 aspect-[4/3] sm:aspect-auto bg-[#F4F4F4] relative overflow-hidden shrink-0 group"
        >
          <ProductImage
            src={product.image}
            alt={product.name}
            imagePosition={product.imagePosition}
            className="w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777777]">
              <span>
                {product.categoryName} <span aria-hidden="true">·</span> {product.condition}{' '}
                <span aria-hidden="true">·</span> {product.availability}
              </span>
              <span className="font-mono-tabular">{product.demoRef}</span>
            </div>

            <Link
              to={`/product/${product.id}`}
              className="block text-base font-bold text-[#1A1A2E] hover:text-[#950740] mt-1.5 transition-colors"
            >
              {product.name}
            </Link>
            <p className="text-sm text-[#555555] mt-1.5 line-clamp-2">{product.shortDescription}</p>
            <div className="mt-2.5">{renderFitmentLine()}</div>
          </div>

          <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-bold tabular-nums text-[#1A1A2E]">
                {formatNaira(product.priceNgn)}
              </p>
              <p className="text-[11px] text-[#777777]">
                {product.priceNgn !== null ? 'Illustrative demo price' : 'Confirm price via WhatsApp'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSave}
                aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#950740] bg-[#FDF2F6] text-[#950740]'
                    : 'border-neutral-200 text-[#777777] hover:text-[#950740]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              </button>
              <Link
                to={`/product/${product.id}`}
                className="px-4 py-2 rounded-full border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:border-[#1A1A2E] transition-colors whitespace-nowrap"
              >
                View Details
              </Link>
              <button
                type="button"
                onClick={handleAddToCart}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-neutral-200/90 rounded-xl overflow-hidden flex flex-col group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Studio Image Area */}
      <div className="relative aspect-[4/3] bg-[#F4F4F4] overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <ProductImage
            src={product.image}
            alt={product.name}
            imagePosition={product.imagePosition}
            className="w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Subtle corner icon controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            className={`w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center transition-colors cursor-pointer ${
              isSaved ? 'text-[#950740]' : 'text-[#555555] hover:text-[#950740]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#555555] hover:text-[#950740] transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Content Area — uniform field order */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div>
          <p className="text-[11px] font-medium text-[#777777] truncate">
            {product.categoryName} <span aria-hidden="true">·</span> {product.condition}
          </p>

          <Link
            to={`/product/${product.id}`}
            className="block text-[15px] font-bold text-[#1A1A2E] hover:text-[#950740] mt-1 line-clamp-2 leading-snug transition-colors"
          >
            {product.name}
          </Link>

          <p className="text-[11px] font-mono-tabular text-[#777777] mt-1.5 flex items-center justify-between gap-2">
            <span className="truncate">{product.demoRef}</span>
            <span className="text-[#1A1A2E]/75 shrink-0">{product.availability}</span>
          </p>

          <div className="mt-2 pt-2 border-t border-neutral-100">{renderFitmentLine()}</div>
        </div>

        <div className="space-y-3 pt-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-bold tabular-nums text-[#1A1A2E]">
              {formatNaira(product.priceNgn)}
            </span>
            <span className="text-[11px] text-[#777777]">
              {product.priceNgn !== null ? 'Demo est.' : 'Enquiry'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
              className="py-2 px-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>
            <Link
              to={`/product/${product.id}`}
              className="py-2 px-3 rounded-full border border-neutral-300 hover:border-[#1A1A2E] text-[#1A1A2E] text-xs font-semibold text-center transition-colors whitespace-nowrap"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
