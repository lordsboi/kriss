import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CarFront, Compass, MessageCircle, Search, Wrench } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/assets';
import { PARTS_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { useUI } from '../context/UIContext';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CategoryItem } from '../types';
import { formatVehicleName } from '../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';
import { TypewriterHeadline } from '../components/Hero/TypewriterHeadline';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { ProductImage } from '../components/ProductCard/ProductImage';

const FEATURED_DEPARTMENT_SLUGS = [
  'engine-components',
  'gearboxes-transmissions',
  'brainboxes-ecus',
  'braking-systems',
];

export function PartsPage() {
  usePageMeta(
    'Ford Spare Parts & Accessories | Kriss Auto Ventures',
    'Discover Ford spare parts, engines, gearboxes, brainboxes, brake systems, and accessories at Kriss Auto Ventures.'
  );

  const navigate = useNavigate();
  const { selectedVehicle } = useVehicle();
  const { setVehicleModalOpen } = useUI();

  const featuredCategories = PARTS_CATEGORIES.filter((cat) =>
    FEATURED_DEPARTMENT_SLUGS.includes(cat.slug)
  );
  const featuredParts = PRODUCTS.filter((p) => p.department === 'parts' && p.featured).slice(0, 4);

  const handleCategorySelect = (category: CategoryItem) => {
    if (category.slug === 'automotive-accessories') {
      navigate('/catalog?department=accessories');
      return;
    }
    navigate(`/catalog?department=parts&category=${encodeURIComponent(category.slug)}`);
  };

  const whatsappTeamUrl = buildWhatsAppEnquiryUrl(
    `Hello Kriss Auto Ventures, I am looking for a specific Ford spare part${
      selectedVehicle ? ` for my ${formatVehicleName(selectedVehicle)}` : ''
    }. Could your team assist?`
  );

  return (
    <div className="bg-white">
      {/* A. Hero Section with 50-Headline Typewriter */}
      <section className="relative bg-[#1A1A2E] overflow-hidden">
        <div className="absolute inset-0">
          <ProductImage
            src={GENERATED_IMAGES.heroPartsPickup}
            alt="Ford pickup driving across rugged terrain at golden hour"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E]/92 via-[#1A1A2E]/72 to-[#1A1A2E]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FDF2F6]/85 uppercase">
              Kriss Auto Ventures · Ford Parts &amp; Accessories
            </p>
            <TypewriterHeadline />
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Discover Ford spare parts and automotive components with Kriss Auto Ventures. From
              engines and gearboxes to brainboxes, braking, and routine maintenance kits.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold transition-colors shadow-sm"
              >
                <span>Shop Parts</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/find-part"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#1A1A2E] border border-white/35 text-sm font-semibold transition-colors"
              >
                <span>Find Your Part</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. Vehicle Compatibility Banner */}
      <section className="bg-[#950740] text-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <CarFront className="w-6 h-6 text-white" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                THE RIGHT PART STARTS WITH THE RIGHT VEHICLE.
              </h2>
              <p className="text-sm text-[#FDF2F6]/90 mt-1">
                {selectedVehicle
                  ? `Active garage selection: ${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine}).`
                  : 'Select your Ford model to explore compatible components.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/fitment"
              className="px-6 py-3 rounded-full border border-white/40 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Compatibility Guide
            </Link>
            <button
              type="button"
              onClick={() => setVehicleModalOpen(true)}
              className="px-7 py-3 rounded-full bg-white text-[#950740] hover:bg-[#FDF2F6] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              {selectedVehicle ? 'Change Vehicle' : 'Select Vehicle'}
            </button>
          </div>
        </div>
      </section>

      {/* C. Featured Parts Departments Preview -> Links to Dedicated /categories Page */}
      <section className="py-16 bg-[#F4F4F4]/60 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
                Shop by Parts Department
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Explore key mechanical and electrical categories or view all twelve Ford departments.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-xs font-semibold text-[#950740] hover:text-[#6F0530] inline-flex items-center gap-1"
            >
              <span>View all 12 departments</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredCategories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                variant="parts"
                onSelect={handleCategorySelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D. Featured Ford Components -> Links to Dedicated /catalog Page */}
      <section className="py-16 bg-white border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
                Featured Ford Components
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Frequently requested drivetrain, braking, electrical, and service items (demo pricing).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                to="/catalog"
                className="text-xs font-semibold text-[#950740] hover:text-[#6F0530] inline-flex items-center gap-1"
              >
                <span>Browse full catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/accessories"
                className="text-xs font-semibold text-[#1A1A2E] hover:text-[#950740] inline-flex items-center gap-1"
              >
                <span>Ford Accessories</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredParts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Quick Storefront Directory -> Each Section on its Dedicated Page */}
      <section className="py-14 bg-[#F4F4F4]/60 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/catalog"
            className="group bg-white rounded-xl border border-neutral-200/90 p-6 hover:border-[#950740] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <span className="w-10 h-10 rounded-lg bg-[#FDF2F6] text-[#950740] flex items-center justify-center">
                <Search className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-[#1A1A2E] group-hover:text-[#950740] transition-colors">
                Full Searchable Catalogue
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Filter Ford parts and accessories by category, condition, availability, and saved
                vehicle.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#950740]">
              <span>Open Catalogue</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/delivery"
            className="group bg-white rounded-xl border border-neutral-200/90 p-6 hover:border-[#950740] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <span className="w-10 h-10 rounded-lg bg-[#FDF2F6] text-[#950740] flex items-center justify-center">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-[#1A1A2E] group-hover:text-[#950740] transition-colors">
                Pickup &amp; Waybill Dispatch
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Learn how counter collection, city dispatch, and interstate waybill enquiries work.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#950740]">
              <span>View Delivery Info</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>

          <Link
            to="/about"
            className="group bg-white rounded-xl border border-neutral-200/90 p-6 hover:border-[#950740] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <span className="w-10 h-10 rounded-lg bg-[#FDF2F6] text-[#950740] flex items-center justify-center">
                <Wrench className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-[#1A1A2E] group-hover:text-[#950740] transition-colors">
                Why Kriss Auto Ventures
              </h3>
              <p className="text-sm text-[#555555] leading-relaxed">
                Read about our dedicated Ford platform focus, direct product support, and WhatsApp
                workflow.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#950740]">
              <span>About Our Store</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* F. Product Enquiry Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#1A1A2E] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#FDF2F6]/80">
                Direct Parts Counter Assistance
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                NEED A SPECIFIC FORD PART?
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Tell us what you&apos;re looking for. Share your Ford model, year, or VIN and
                we&apos;ll help you make an enquiry.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/find-part"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/30 hover:bg-white hover:text-[#1A1A2E] text-white text-sm font-semibold transition-colors"
              >
                <span>Open Part Request Form</span>
              </Link>
              <a
                href={whatsappTeamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat With Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
