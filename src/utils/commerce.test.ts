import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import { ALL_CATEGORIES } from '../data/categories';
import { checkProductFitment, formatVehicleName } from './fitment';
import { filterAndSortCatalog, formatNaira, getSearchSuggestions } from './catalog';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateCartSummary,
} from './whatsapp';
import { SelectedVehicle } from '../types';

const sampleVehicle: SelectedVehicle = {
  year: 2021,
  make: 'Ford',
  model: 'F-150',
  trim: 'XLT',
  engine: '3.5L EcoBoost V6',
};

test('formatVehicleName renders clean readable label', () => {
  assert.equal(formatVehicleName(sampleVehicle), '2021 Ford F-150 XLT');
  assert.equal(formatVehicleName(null), '');
});

test('checkProductFitment distinguishes illustrative match, mismatch, year mismatch, and universal', () => {
  const brakePad = PRODUCTS.find((p) => p.id === 'prod-brake-pad-set')!;
  const wipers = PRODUCTS.find((p) => p.id === 'prod-wiper-blades')!;
  const tonneau = PRODUCTS.find((p) => p.id === 'prod-tonneau-bed-cover')!;

  assert.equal(checkProductFitment(brakePad, sampleVehicle).status, 'illustrative-match');
  assert.equal(checkProductFitment(wipers, sampleVehicle).status, 'universal');
  assert.equal(checkProductFitment(brakePad, null).status, 'no-vehicle');

  const fiestaVehicle: SelectedVehicle = {
    year: 2019,
    make: 'Ford',
    model: 'Fiesta',
    trim: 'SE',
    engine: '1.6L Ti-VCT I4',
  };
  assert.equal(checkProductFitment(tonneau, fiestaVehicle).status, 'model-mismatch');

  const oldF150: SelectedVehicle = {
    ...sampleVehicle,
    year: 2013,
  };
  assert.equal(checkProductFitment(brakePad, oldF150).status, 'year-mismatch');
});

test('filterAndSortCatalog filters by query, category, and price order', () => {
  const braking = filterAndSortCatalog(PRODUCTS, {
    categorySlug: 'braking-systems',
  });
  assert.equal(braking.length, 1);
  assert.equal(braking[0].id, 'prod-brake-pad-set');

  const byRef = filterAndSortCatalog(PRODUCTS, { query: 'DEMO-KAV-ECU-408' });
  assert.equal(byRef.length, 1);
  assert.equal(byRef[0].id, 'prod-ecu-brainbox');

  const ascending = filterAndSortCatalog(PRODUCTS, {
    department: 'parts',
    sort: 'price-asc',
  });
  assert.equal(ascending[0].priceNgn, 14500);
  // Request price (null) sorts to end in ascending mode
  assert.equal(ascending[ascending.length - 1].priceNgn, null);
});

test('getSearchSuggestions returns matching products and categories', () => {
  const result = getSearchSuggestions('brake', PRODUCTS, ALL_CATEGORIES);
  assert.ok(result.products.length >= 2);
  assert.ok(result.categories.some((c) => c.slug === 'braking-systems'));
});

test('calculateCartSummary computes subtotal, request-price flag, and demo promo discount', () => {
  const summary = calculateCartSummary(
    [
      { productId: 'prod-brake-pad-set', quantity: 2 }, // 68,000 * 2 = 136,000
      { productId: 'prod-engine-assembly', quantity: 1 }, // Request price
    ],
    PRODUCTS,
    'KRISS5'
  );

  assert.equal(summary.itemCount, 3);
  assert.equal(summary.pricedSubtotalNgn, 136000);
  assert.equal(summary.hasRequestPriceItems, true);
  assert.equal(summary.discountPercent, 5);
  assert.equal(summary.discountAmountNgn, 6800);
  assert.equal(summary.estimatedTotalNgn, 129200);
});

test('buildWhatsAppOrderUrl encodes structured order details to verified WhatsApp number', () => {
  const params = {
    items: [{ productId: 'prod-brake-pad-set', quantity: 2 }],
    products: PRODUCTS,
    vehicle: sampleVehicle,
    fulfilment: 'counter-pickup' as const,
    promoCode: 'KRISS5',
  };
  const msg = buildWhatsAppOrderMessage(params);
  assert.ok(msg.includes('2021 Ford F-150 XLT'));
  assert.ok(msg.includes('DEMO-KAV-BRK-310'));
  assert.ok(msg.includes('Qty: 2'));
  assert.ok(msg.includes('15 Cole Street, Surulere, Lagos'));

  const url = buildWhatsAppOrderUrl(params);
  assert.ok(url.startsWith('https://wa.me/2348038515680?text='));
  assert.equal(formatNaira(68000), '₦68,000');
  assert.equal(formatNaira(null), 'Request Price');
});
