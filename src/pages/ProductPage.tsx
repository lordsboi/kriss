import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CarFront,
  CheckCircle2,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatNaira } from '../utils/catalog';
import { checkProductFitment, formatVehicleName } from '../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { ProductImage } from '../components/ProductCard/ProductImage';

export function ProductPage() {
  const { id = '' } = useParams();
  const product = getProductById(id);

  usePageMeta(
    product
      ? `${product.name} | Kriss Auto Ventures Nigeria`
      : 'Product Not Found | Kriss Auto Ventures',
    product
      ? `${product.shortDescription} Reference ${product.demoRef}. Enquire with Kriss Auto Ventures Lagos.`
      : 'Explore Ford spare parts and accessories at Kriss Auto Ventures.'
  );

  const { selectedVehicle } = useVehicle();
  const { addToCart, savedProductIds, toggleSavedProduct } = useCart();
  const { setVehicleModalOpen, setCartDrawerOpen, pushToast } = useUI();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0 });
  }, [id]);

  if (!product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#1A1A2E]">Product Not Found</h1>
        <p className="text-sm text-[#777777] mt-2">
          The Ford part or accessory you requested is no longer in this demo catalogue.
        </p>
        <Link
          to="/parts"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return to Parts Storefront</span>
        </Link>
      </div>
    );
  }

  const fitment = checkProductFitment(product, selectedVehicle);
  const isSaved = savedProductIds.includes(product.id);
  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, position: product.imagePosition, caption: product.name }];
  const activeSlide = gallery[selectedImageIdx] ?? gallery[0];

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.department === product.department)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setCartDrawerOpen(true);
    pushToast({
      title: 'Added to Cart',
      description: `${quantity} × ${product.name}`,
      tone: 'success',
    });
  };

  const whatsappProductUrl = buildWhatsAppEnquiryUrl(
    [
      'Hello Kriss Auto Ventures,',
      `I would like to enquire about: ${product.name}`,
      `Demo Reference: ${product.demoRef}`,
      `Quantity: ${quantity}`,
      selectedVehicle
        ? `My Vehicle: ${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine})`
        : 'My Vehicle: Will share VIN / model details',
      'Please confirm stock availability, exact VIN fitment, and current pricing.',
    ].join('\n')
  );

  return (
    <div className="bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#777777] mb-6 flex flex-wrap items-center gap-2">
          <Link to="/parts" className="hover:text-[#950740]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={product.department === 'accessories' ? '/accessories' : '/parts'}
            className="hover:text-[#950740] capitalize"
          >
            {product.department}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/catalog?department=${encodeURIComponent(
              product.department
            )}&category=${encodeURIComponent(product.categorySlug)}`}
            className="hover:text-[#950740]"
          >
            {product.categoryName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1A1A2E] font-medium truncate">{product.name}</span>
        </nav>

        {/* Contiguous Two-Column PDP Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Sticky Image Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-36 space-y-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F4F4F4] border border-neutral-200">
              <ProductImage
                src={activeSlide.src}
                alt={activeSlide.caption || product.name}
                imagePosition={activeSlide.position || product.imagePosition}
                loading="eager"
                className="w-full h-full"
              />
            </div>
            <p className="text-xs text-[#777777]">{activeSlide.caption}</p>

            {gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {gallery.map((item, idx) => (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View gallery photo ${idx + 1}: ${item.caption}`}
                    className={`aspect-[4/3] rounded-lg overflow-hidden bg-[#F4F4F4] border-2 transition-colors cursor-pointer ${
                      idx === selectedImageIdx
                        ? 'border-[#950740]'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <ProductImage
                      src={item.src}
                      alt={item.caption}
                      imagePosition={item.position}
                      className="w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Contiguous Purchase & Fitment Module */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-neutral-200 pb-5 space-y-2">
              <p className="text-xs font-semibold text-[#777777]">
                {product.categoryName} <span aria-hidden="true">·</span> {product.condition}{' '}
                <span aria-hidden="true">·</span> {product.availability}
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
                {product.name}
              </h1>
              <p className="text-xs font-mono-tabular text-[#777777]">
                Reference: {product.demoRef} (Illustrative Demo Code)
              </p>

              <div className="pt-2 flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold font-mono-tabular text-[#1A1A2E]">
                  {formatNaira(product.priceNgn)}
                </span>
                <span className="text-xs text-[#777777]">
                  {product.priceNgn !== null
                    ? 'Illustrative demo estimate'
                    : 'Confirm live price via WhatsApp'}
                </span>
              </div>
            </div>

            {/* Fitment Box */}
            <div className="p-4 rounded-xl bg-[#F4F4F4] border border-neutral-200/80 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  {fitment.status === 'illustrative-match' || fitment.status === 'universal' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : fitment.status === 'no-vehicle' ? (
                    <CarFront className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#1A1A2E]">{fitment.label}</p>
                    <p className="text-xs text-[#555555] mt-0.5 leading-relaxed">{fitment.detail}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setVehicleModalOpen(true)}
                  className="text-xs font-semibold text-[#950740] hover:underline shrink-0 cursor-pointer"
                >
                  {selectedVehicle ? 'Change' : 'Select'}
                </button>
              </div>
            </div>

            {/* Quantity & Primary Conversion Controls */}
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <label className="text-xs font-semibold text-[#1A1A2E]">Quantity</label>
                <div className="inline-flex items-center border border-neutral-300 rounded-full">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span
                    data-testid="pdp-quantity"
                    className="px-4 text-sm font-bold font-mono-tabular"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="Increase quantity"
                    className="p-2.5 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const saved = toggleSavedProduct(product.id);
                    pushToast({
                      title: saved ? 'Saved Product' : 'Removed from Saved',
                      description: product.name,
                      tone: 'info',
                    });
                  }}
                  aria-label={isSaved ? 'Remove from saved products' : 'Save product'}
                  className={`ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                    isSaved
                      ? 'border-[#950740] bg-[#FDF2F6] text-[#950740]'
                      : 'border-neutral-300 text-[#555555] hover:border-[#950740] hover:text-[#950740]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-3.5 px-6 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>

              <a
                href={whatsappProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry for This Part</span>
              </a>
            </div>

            {/* Description */}
            <div className="pt-4 border-t border-neutral-200 space-y-2.5">
              <h2 className="text-sm font-bold text-[#1A1A2E]">Overview</h2>
              <p className="text-sm text-[#555555] leading-relaxed">{product.description}</p>
            </div>

            {/* Technical Specifications */}
            <div className="pt-4 border-t border-neutral-200 space-y-3">
              <h2 className="text-sm font-bold text-[#1A1A2E]">Specifications</h2>
              <dl className="divide-y divide-neutral-100 border border-neutral-200 rounded-xl overflow-hidden text-xs">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-5 gap-3 px-4 py-2.5 bg-white even:bg-[#FAFAFA]"
                  >
                    <dt className="col-span-2 font-semibold text-[#555555]">{spec.label}</dt>
                    <dd className="col-span-3 text-[#1A1A2E] font-mono-tabular">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Illustrative Compatibility List */}
            <div className="pt-4 border-t border-neutral-200 space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A2E]">
                Illustrative Compatible Models ({product.compatibleYears[0]}–{product.compatibleYears[1]})
              </h2>
              <p className="text-xs text-[#555555] leading-relaxed">
                {product.compatibleModels.join(' · ')}
              </p>
              <p className="text-[11px] text-[#777777]">
                Note: Model list is illustrative for demonstration. Confirm exact Ford part fitment
                via VIN with Kriss Auto Ventures prior to collection or dispatch.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-12 border-t border-neutral-200">
            <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">Related Ford Components</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
