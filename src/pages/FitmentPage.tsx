import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CarFront, Info } from 'lucide-react';
import { VEHICLE_MODELS } from '../data/vehicles';
import { useUI } from '../context/UIContext';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatVehicleName } from '../utils/fitment';
import { ProductImage } from '../components/ProductCard/ProductImage';

export function FitmentPage() {
  usePageMeta(
    'Ford Vehicle Compatibility & Fitment | Kriss Auto Ventures',
    'Select your Ford model, year, trim, and engine to explore illustrative spare-part compatibility across F-150, Ranger, Explorer, Escape, Edge, Bronco, and more.'
  );

  const navigate = useNavigate();
  const { selectedVehicle, setSelectedVehicle } = useVehicle();
  const { setVehicleModalOpen, pushToast } = useUI();

  const handleQuickSelectModel = (modelId: string) => {
    const cfg = VEHICLE_MODELS.find((v) => v.id === modelId);
    if (!cfg) return;
    const vehicle = {
      year: cfg.years[0],
      make: cfg.make,
      model: cfg.model,
      trim: cfg.trims[0],
      engine: cfg.engines[0],
    };
    setSelectedVehicle(vehicle);
    pushToast({
      title: `Garage Updated: Ford ${cfg.model}`,
      description: `Opening compatible catalogue items for ${formatVehicleName(vehicle)}.`,
      tone: 'success',
    });
    navigate(`/catalog?model=${encodeURIComponent(cfg.model)}`);
  };

  return (
    <div className="bg-white">
      <section className="bg-[#950740] text-white py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <nav aria-label="Breadcrumb" className="text-xs text-white/75 flex items-center gap-2">
              <Link to="/parts" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">Vehicle Compatibility</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ford Vehicle Compatibility &amp; Fitment
            </h1>
            <p className="text-sm sm:text-base text-[#FDF2F6]/90 leading-relaxed">
              {selectedVehicle
                ? `Active saved vehicle: ${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine}).`
                : 'Save your Ford model, year, trim, and engine to preview illustrative compatibility tags across our catalogue.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVehicleModalOpen(true)}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#950740] hover:bg-[#FDF2F6] text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
          >
            <CarFront className="w-4 h-4" aria-hidden="true" />
            <span>{selectedVehicle ? 'Change Saved Vehicle' : 'Open 5-Step Fitment Selector'}</span>
          </button>
        </div>
      </section>

      <section className="py-12 max-w-[1360px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="p-4 sm:p-5 rounded-xl bg-[#F4F4F4] border border-neutral-200 flex items-start gap-3 text-xs sm:text-sm text-[#555555]">
          <Info className="w-5 h-5 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="text-[#1A1A2E]">Illustrative Fitment Guide:</strong> Model-year
            and trim data in this online demo catalogue are illustrative compatibility guides.
            Because Ford hardware revisions (especially ECUs, transmissions, and sensors) depend on
            build plant and VIN, always confirm exact fitment by VIN with our counter before
            ordering.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2">Supported Ford Platforms (11)</h2>
          <p className="text-sm text-[#777777] mb-7">
            Choose any Ford vehicle below to set it as your active garage selection and browse
            compatible parts.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VEHICLE_MODELS.map((vehicle) => (
              <div
                key={vehicle.id}
                className="rounded-xl border border-neutral-200 overflow-hidden bg-white flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#1A1A2E] overflow-hidden">
                    <ProductImage
                      src={vehicle.image}
                      alt={`${vehicle.make} ${vehicle.model}`}
                      imagePosition={vehicle.imagePosition}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-[#1A1A2E]">
                        {vehicle.make} {vehicle.model}
                      </h3>
                      <span className="text-xs font-medium text-[#777777]">
                        {vehicle.bodyStyle}
                      </span>
                    </div>
                    <p className="text-xs text-[#555555]">{vehicle.tagline}</p>
                    <div className="pt-2 border-t border-neutral-100 space-y-1 text-xs text-[#555555]">
                      <p>
                        <strong className="text-[#1A1A2E]">Years:</strong>{' '}
                        {vehicle.years[vehicle.years.length - 1]}–{vehicle.years[0]}
                      </p>
                      <p>
                        <strong className="text-[#1A1A2E]">Trims:</strong>{' '}
                        {vehicle.trims.join(', ')}
                      </p>
                      <p>
                        <strong className="text-[#1A1A2E]">Engines:</strong>{' '}
                        {vehicle.engines.join(', ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => handleQuickSelectModel(vehicle.id)}
                    className="w-full py-2.5 px-4 rounded-full bg-[#1A1A2E] hover:bg-[#950740] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Shop {vehicle.model} Parts</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
