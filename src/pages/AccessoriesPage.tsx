import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, CarFront } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/assets';
import { ACCESSORIES_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { FEATURED_ACCESSORY_VEHICLES, VEHICLE_MODELS } from '../data/vehicles';
import { useUI } from '../context/UIContext';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CategoryItem } from '../types';
import { CategoryCard } from '../components/CategoryCard/CategoryCard';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { ProductImage } from '../components/ProductCard/ProductImage';

const LIFESTYLE_STORIES = [
  {
    title: 'Off-Road Adventures',
    description:
      'Equip your Ford Ranger, F-150, or Bronco with matte-black alloy wheels, monotube dampers, and underbody readiness.',
    image: GENERATED_IMAGES.heroPartsPickup,
    imagePosition: 'object-right',
    categorySlug: 'wheels-accessories',
  },
  {
    title: 'Weekend Travel',
    description:
      'Add lockable roof crossbars and weather-sealed cargo boxes built for Lagos-to-Abuja and interstate road trips.',
    image: GENERATED_IMAGES.heroAccessoriesSuv,
    imagePosition: 'object-center',
    categorySlug: 'cargo-solutions',
  },
  {
    title: 'Cargo & Storage',
    description:
      'Protect pickup bed equipment from rain and dust with flush aluminum tri-fold tonneau bed covers and tie-down accessories.',
    image: GENERATED_IMAGES.heroPartsPickup,
    imagePosition: 'object-center',
    categorySlug: 'bed-accessories',
  },
  {
    title: 'Interior Upgrades',
    description:
      'Keep cabin carpeting spotless through rainy-season commutes with precision contoured all-weather TPE floor liners.',
    image: GENERATED_IMAGES.studioAccessoriesInterior,
    imagePosition: 'object-left',
    categorySlug: 'floor-mats',
  },
];

export function AccessoriesPage() {
  usePageMeta(
    'Ford Accessories Nigeria | Exterior, Interior & Cargo | Kriss Auto Ventures',
    'Explore Ford accessories designed to complement your F-150, Ranger, Bronco, Explorer, Mustang, and Maverick at Kriss Auto Ventures Lagos.'
  );

  const navigate = useNavigate();
  const { setSelectedVehicle } = useVehicle();
  const { setRewardsModalOpen, pushToast } = useUI();

  const featuredVehicles = FEATURED_ACCESSORY_VEHICLES.map((modelName) =>
    VEHICLE_MODELS.find((v) => v.model === modelName)
  ).filter((v): v is NonNullable<typeof v> => Boolean(v));

  const featuredAccessories = PRODUCTS.filter((p) => p.department === 'accessories').slice(0, 4);

  const handleCategorySelect = (category: CategoryItem) => {
    navigate(`/catalog?department=accessories&category=${encodeURIComponent(category.slug)}`);
  };

  const handleVehicleCarouselClick = (modelName: string) => {
    const config = VEHICLE_MODELS.find((v) => v.model === modelName);
    if (config) {
      const updatedVehicle = {
        year: config.years[0],
        make: config.make,
        model: config.model,
        trim: config.trims[0],
        engine: config.engines[0],
      };
      setSelectedVehicle(updatedVehicle);
      pushToast({
        title: `Filtering Accessories for Ford ${config.model}`,
        description: `Saved ${updatedVehicle.year} Ford ${config.model} ${updatedVehicle.trim} to your garage.`,
        tone: 'success',
      });
    }
    navigate(`/catalog?department=accessories&model=${encodeURIComponent(modelName)}`);
  };

  return (
    <div className="bg-white">
      {/* A. Accessories Hero */}
      <section className="relative bg-[#1A1A2E] overflow-hidden">
        <div className="absolute inset-0">
          <ProductImage
            src={GENERATED_IMAGES.heroAccessoriesSuv}
            alt="Ford SUV equipped with roof cargo box, off-road wheels, and side steps"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#1A1A2E]/90 via-[#1A1A2E]/65 to-[#1A1A2E]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FDF2F6]/85 uppercase">
              Kriss Auto Ventures Accessories
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-tight text-white">
              MAKE EVERY DRIVE YOUR OWN.
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Explore accessories designed to complement your Ford—from rugged cargo solutions and
              all-weather floor mats to wheels and performance braking upgrades.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/catalog?department=accessories"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold transition-colors"
              >
                <span>Shop Accessories Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/fitment"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#1A1A2E] border border-white/35 text-sm font-semibold transition-colors"
              >
                <span>Vehicle Fitment Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. Visual 4-Column Overlay Category Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
                Shop Accessories by Category
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Select any category to open filtered accessories in the catalogue.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-xs font-semibold text-[#950740] hover:text-[#6F0530] inline-flex items-center gap-1"
            >
              <span>All Parts &amp; Accessories Categories</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACCESSORIES_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                variant="overlay"
                onSelect={handleCategorySelect}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C. Shop by Vehicle Horizontal Carousel */}
      <section className="py-16 bg-[#F4F4F4]/70 border-y border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
                Shop by Ford Vehicle
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Choose a model to update your garage vehicle and view matching accessories.
              </p>
            </div>
            <Link
              to="/fitment"
              className="text-xs font-semibold text-[#950740] hover:text-[#6F0530] inline-flex items-center gap-1"
            >
              <span>Explore all 11 Ford models</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {featuredVehicles.map((vehicle) => (
              <button
                key={vehicle.id}
                type="button"
                onClick={() => handleVehicleCarouselClick(vehicle.model)}
                className="snap-start shrink-0 w-[260px] sm:w-[290px] bg-white rounded-xl overflow-hidden border border-neutral-200 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#950740] cursor-pointer"
              >
                <div className="aspect-[16/10] bg-[#1A1A2E] overflow-hidden relative">
                  <ProductImage
                    src={vehicle.image}
                    alt={`Ford ${vehicle.model}`}
                    imagePosition={vehicle.imagePosition}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#1A1A2E]">Ford {vehicle.model}</p>
                    <p className="text-xs text-[#777777] mt-0.5">{vehicle.bodyStyle}</p>
                  </div>
                  <CarFront className="w-4 h-4 shrink-0 text-[#777777]" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* D. Accessorize Your Lifestyle (Two-Column Editorial Section) */}
      <section className="py-16 bg-white border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
              Accessorize Your Lifestyle
            </h2>
            <p className="text-sm text-[#777777] mt-1.5">
              Purpose-built upgrades for workdays, highway travel, and off-road utility across Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LIFESTYLE_STORIES.map((story) => (
              <div
                key={story.title}
                className="group relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#1A1A2E]"
              >
                <ProductImage
                  src={story.image}
                  alt={story.title}
                  imagePosition={story.imagePosition}
                  className="w-full h-full transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/90 via-[#1A1A2E]/40 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white">{story.title}</h3>
                  <p className="text-sm text-white/80 mt-1.5 max-w-lg leading-relaxed">
                    {story.description}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/catalog?department=accessories&category=${encodeURIComponent(
                          story.categorySlug
                        )}`
                      )
                    }
                    className="mt-4 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#FDF2F6] underline underline-offset-4 cursor-pointer"
                  >
                    <span>Explore matching accessories</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Featured Ford Accessories Highlight */}
      <section className="py-16 bg-[#F4F4F4]/60 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
                Featured Ford Accessories
              </h2>
              <p className="text-sm text-[#777777] mt-1">
                Exterior, interior, wheel, cargo, and performance upgrades with illustrative demo pricing.
              </p>
            </div>
            <Link
              to="/catalog?department=accessories"
              className="text-xs font-semibold text-[#950740] hover:text-[#6F0530] inline-flex items-center gap-1"
            >
              <span>Browse all accessories</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAccessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* F. Crimson Rewards Promotional Banner */}
      <section className="py-12 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#950740] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#FDF2F6]/90">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>Kriss Auto Ventures Configurable Rewards</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                MORE VALUE IN EVERY DRIVE.
              </h2>
              <p className="text-sm sm:text-base text-[#FDF2F6]/90 leading-relaxed">
                Discover parts, accessories and exclusive offers from Kriss Auto Ventures. Independent
                store loyalty perks configurable for returning drivers and workshops.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRewardsModalOpen(true)}
              className="self-start lg:self-auto px-7 py-3.5 rounded-full bg-white text-[#950740] hover:bg-[#FDF2F6] text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Kriss Rewards Details
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
