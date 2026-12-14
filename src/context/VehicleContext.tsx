import React, { createContext, useContext, useEffect, useState } from 'react';
import { SelectedVehicle } from '../types';

const STORAGE_KEY = 'kriss_auto_selected_vehicle_v1';

interface VehicleContextValue {
  selectedVehicle: SelectedVehicle | null;
  setSelectedVehicle: (vehicle: SelectedVehicle | null) => void;
  clearVehicle: () => void;
}

const VehicleContext = createContext<VehicleContextValue | undefined>(undefined);

function readStoredVehicle(): SelectedVehicle | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SelectedVehicle;
    if (parsed && typeof parsed.year === 'number' && parsed.make && parsed.model) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function VehicleProvider({ children }: { children: React.ReactNode }) {
  const [selectedVehicle, setSelectedVehicleState] = useState<SelectedVehicle | null>(() =>
    readStoredVehicle()
  );

  useEffect(() => {
    try {
      if (selectedVehicle) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedVehicle));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [selectedVehicle]);

  const setSelectedVehicle = (vehicle: SelectedVehicle | null) => {
    setSelectedVehicleState(vehicle);
  };

  const clearVehicle = () => {
    setSelectedVehicleState(null);
  };

  return (
    <VehicleContext.Provider value={{ selectedVehicle, setSelectedVehicle, clearVehicle }}>
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicle() {
  const ctx = useContext(VehicleContext);
  if (!ctx) {
    throw new Error('useVehicle must be used inside VehicleProvider');
  }
  return ctx;
}
