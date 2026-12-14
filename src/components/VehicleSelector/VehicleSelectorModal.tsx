import React, { useEffect, useMemo, useState } from 'react';
import { CarFront, Check, Info, Trash2, X } from 'lucide-react';
import { AVAILABLE_MAKES, VEHICLE_MODELS } from '../../data/vehicles';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatVehicleName } from '../../utils/fitment';

export function VehicleSelectorModal() {
  const { vehicleModalOpen, setVehicleModalOpen, pushToast } = useUI();
  const { selectedVehicle, setSelectedVehicle, clearVehicle } = useVehicle();

  const [make, setMake] = useState<string>('Ford');
  const [modelName, setModelName] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const [trim, setTrim] = useState<string>('');
  const [engine, setEngine] = useState<string>('');
  const [error, setError] = useState<string>('');

  const allYears = useMemo(() => {
    const yearsSet = new Set<number>();
    VEHICLE_MODELS.forEach((v) => v.years.forEach((y) => yearsSet.add(y)));
    return Array.from(yearsSet).sort((a, b) => b - a);
  }, []);

  const selectedModelConfig = useMemo(
    () => VEHICLE_MODELS.find((v) => v.model === modelName),
    [modelName]
  );

  const availableModels = useMemo(() => {
    if (!year) return VEHICLE_MODELS;
    const numericYear = Number(year);
    return VEHICLE_MODELS.filter((v) => v.years.includes(numericYear));
  }, [year]);

  useEffect(() => {
    if (vehicleModalOpen) {
      if (selectedVehicle) {
        setMake(selectedVehicle.make);
        setModelName(selectedVehicle.model);
        setYear(String(selectedVehicle.year));
        setTrim(selectedVehicle.trim);
        setEngine(selectedVehicle.engine);
      } else {
        setMake('Ford');
        setModelName('');
        setYear('');
        setTrim('');
        setEngine('');
      }
      setError('');
    }
  }, [vehicleModalOpen, selectedVehicle]);

  useEffect(() => {
    if (!vehicleModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVehicleModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [vehicleModalOpen, setVehicleModalOpen]);

  if (!vehicleModalOpen) return null;

  const handleYearChange = (nextYear: string) => {
    setYear(nextYear);
    setError('');
    if (modelName && nextYear) {
      const cfg = VEHICLE_MODELS.find((v) => v.model === modelName);
      if (cfg && !cfg.years.includes(Number(nextYear))) {
        setModelName('');
        setTrim('');
        setEngine('');
      }
    }
  };

  const handleModelChange = (nextModel: string) => {
    setModelName(nextModel);
    setError('');
    const cfg = VEHICLE_MODELS.find((v) => v.model === nextModel);
    if (cfg) {
      if (!year || !cfg.years.includes(Number(year))) {
        setYear(String(cfg.years[0]));
      }
      setTrim(cfg.trims[0] ?? '');
      setEngine(cfg.engines[0] ?? '');
    } else {
      setTrim('');
      setEngine('');
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!year || !make || !modelName) {
      setError('Please select a Year, Make, and Ford Model to continue.');
      return;
    }
    const cfg = VEHICLE_MODELS.find((v) => v.model === modelName);
    const vehicle = {
      year: Number(year),
      make,
      model: modelName,
      trim: trim || cfg?.trims[0] || 'Standard',
      engine: engine || cfg?.engines[0] || 'Standard Engine',
    };
    setSelectedVehicle(vehicle);
    setVehicleModalOpen(false);
    pushToast({
      title: 'Vehicle Saved',
      description: `${formatVehicleName(vehicle)} applied across catalogue filters.`,
      tone: 'success',
    });
  };

  const handleClear = () => {
    clearVehicle();
    setVehicleModalOpen(false);
    pushToast({
      title: 'Vehicle Cleared',
      description: 'Showing all Ford spare parts and accessories.',
      tone: 'info',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      onClick={() => setVehicleModalOpen(false)}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A1A2E] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#950740] flex items-center justify-center shrink-0">
              <CarFront className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            <div>
              <h2 id="vehicle-modal-title" className="text-lg font-bold">
                Select Your Ford Vehicle
              </h2>
              <p className="text-xs text-white/75 mt-0.5">
                Filter parts and preview illustrative model compatibility
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVehicleModalOpen(false)}
            aria-label="Close vehicle selector"
            className="p-2 text-white/75 hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FDF2F6] border border-[#950740]/30 text-xs font-medium text-[#950740]"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* 1. Year */}
            <div>
              <label
                htmlFor="vehicle-year"
                className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
              >
                1. Year
              </label>
              <select
                id="vehicle-year"
                value={year}
                onChange={(e) => handleYearChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15"
              >
                <option value="">Select Year</option>
                {allYears.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Make */}
            <div>
              <label
                htmlFor="vehicle-make"
                className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
              >
                2. Make
              </label>
              <select
                id="vehicle-make"
                value={make}
                onChange={(e) => setMake(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15"
              >
                {AVAILABLE_MAKES.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Model */}
            <div className="sm:col-span-2">
              <label
                htmlFor="vehicle-model"
                className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
              >
                3. Model
              </label>
              <select
                id="vehicle-model"
                value={modelName}
                onChange={(e) => handleModelChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#1A1A2E] bg-white focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15"
              >
                <option value="">Select Ford Model</option>
                {availableModels.map((v) => (
                  <option key={v.id} value={v.model}>
                    Ford {v.model} ({v.bodyStyle})
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Trim */}
            <div>
              <label
                htmlFor="vehicle-trim"
                className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
              >
                4. Trim
              </label>
              <select
                id="vehicle-trim"
                value={trim}
                onChange={(e) => setTrim(e.target.value)}
                disabled={!selectedModelConfig}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#1A1A2E] bg-white disabled:bg-[#F4F4F4] disabled:text-[#777777] focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15"
              >
                <option value="">Select Trim</option>
                {selectedModelConfig?.trims.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Engine */}
            <div>
              <label
                htmlFor="vehicle-engine"
                className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
              >
                5. Engine Type
              </label>
              <select
                id="vehicle-engine"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                disabled={!selectedModelConfig}
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm text-[#1A1A2E] bg-white disabled:bg-[#F4F4F4] disabled:text-[#777777] focus:outline-none focus:border-[#950740] focus:ring-2 focus:ring-[#950740]/15"
              >
                <option value="">Select Engine</option>
                {selectedModelConfig?.engines.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#F4F4F4] flex items-start gap-2.5 text-xs text-[#555555]">
            <Info className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-[#1A1A2E]">Illustrative Fitment Notice:</strong> Compatibility
              labels in this demo catalogue are indicative guides only. Always confirm exact OEM
              fitment using your vehicle VIN with Kriss Auto Ventures before purchase.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            {selectedVehicle ? (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-[#777777] hover:text-[#950740] hover:bg-[#FDF2F6] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Remove Saved Vehicle</span>
              </button>
            ) : (
              <span className="text-xs text-[#777777]">Saved locally on this device</span>
            )}

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={() => setVehicleModalOpen(false)}
                className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:bg-[#F4F4F4] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Save Vehicle</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
