import { FitmentResult, Product, SelectedVehicle } from '../types';

export function formatVehicleName(vehicle: SelectedVehicle | null): string {
  if (!vehicle) return '';
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.trim ? ` ${vehicle.trim}` : ''}`;
}

export function formatVehicleShort(vehicle: SelectedVehicle | null): string {
  if (!vehicle) return '';
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
}

export function checkProductFitment(
  product: Product,
  vehicle: SelectedVehicle | null
): FitmentResult {
  if (!vehicle) {
    return {
      status: 'no-vehicle',
      label: 'Select vehicle to check fitment',
      detail: 'Add your Ford model to preview illustrative compatibility notes.',
    };
  }

  const isUniversal = product.compatibleModels.some(
    (m) => m.toLowerCase() === 'universal'
  );

  if (isUniversal) {
    return {
      status: 'universal',
      label: 'Illustrative Universal Fit',
      detail: `Generally adaptable across Ford models including ${formatVehicleShort(vehicle)}. Confirm dimensions with our parts counter.`,
    };
  }

  const modelMatches = product.compatibleModels.some(
    (m) => m.toLowerCase() === vehicle.model.toLowerCase()
  );

  if (!modelMatches) {
    return {
      status: 'model-mismatch',
      label: `Does not match ${vehicle.model}`,
      detail: `Illustrative demo list covers ${product.compatibleModels.join(', ')}. Contact our team to source the exact part for your ${formatVehicleShort(vehicle)}.`,
    };
  }

  const [minYear, maxYear] = product.compatibleYears;
  const yearMatches = vehicle.year >= minYear && vehicle.year <= maxYear;

  if (!yearMatches) {
    return {
      status: 'year-mismatch',
      label: `Year check required (${minYear}–${maxYear})`,
      detail: `Listed demo fitment spans ${minYear}–${maxYear} ${vehicle.model}. Confirm VIN compatibility for your ${vehicle.year} model before ordering.`,
    };
  }

  return {
    status: 'illustrative-match',
    label: `Illustrative Fit: ${vehicle.year} ${vehicle.model}`,
    detail: `Matches demo compatibility data for ${formatVehicleName(vehicle)}. Always verify exact OEM number by VIN with Kriss Auto Ventures.`,
  };
}

export function isVehicleCompatible(
  product: Product,
  vehicle: SelectedVehicle | null
): boolean {
  if (!vehicle) return true;
  const result = checkProductFitment(product, vehicle);
  return result.status === 'illustrative-match' || result.status === 'universal';
}
