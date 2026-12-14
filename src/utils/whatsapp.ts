import { BRAND_INFO } from '../data/assets';
import { DEMO_PROMO_CODES } from '../data/products';
import {
  CartItem,
  FulfilmentOption,
  Product,
  PromoCodeConfig,
  SelectedVehicle,
} from '../types';
import { formatNaira } from './catalog';
import { formatVehicleName } from './fitment';

export const FULFILMENT_LABELS: Record<FulfilmentOption, string> = {
  'counter-pickup': 'Parts Counter Collection (15 Cole Street, Surulere, Lagos)',
  'lagos-dispatch': 'Lagos Dispatch Arrangement (Quote on Confirmation)',
  'interstate-waybill': 'Interstate Waybill Across Nigeria (Quote on Confirmation)',
};

export interface CartSummary {
  itemCount: number;
  pricedSubtotalNgn: number;
  hasRequestPriceItems: boolean;
  discountPercent: number;
  discountAmountNgn: number;
  estimatedTotalNgn: number;
  appliedPromo: PromoCodeConfig | null;
}

export function resolvePromoCode(code: string): PromoCodeConfig | null {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  return DEMO_PROMO_CODES.find((p) => p.code === normalized) ?? null;
}

export function calculateCartSummary(
  items: CartItem[],
  products: Product[],
  promoCode: string
): CartSummary {
  let itemCount = 0;
  let pricedSubtotalNgn = 0;
  let hasRequestPriceItems = false;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product || item.quantity <= 0) continue;
    itemCount += item.quantity;
    if (product.priceNgn === null) {
      hasRequestPriceItems = true;
    } else {
      pricedSubtotalNgn += product.priceNgn * item.quantity;
    }
  }

  const appliedPromo = resolvePromoCode(promoCode);
  const discountPercent = appliedPromo ? appliedPromo.discountPercent : 0;
  const discountAmountNgn = Math.round((pricedSubtotalNgn * discountPercent) / 100);
  const estimatedTotalNgn = Math.max(0, pricedSubtotalNgn - discountAmountNgn);

  return {
    itemCount,
    pricedSubtotalNgn,
    hasRequestPriceItems,
    discountPercent,
    discountAmountNgn,
    estimatedTotalNgn,
    appliedPromo,
  };
}

export function buildWhatsAppOrderMessage(params: {
  items: CartItem[];
  products: Product[];
  vehicle: SelectedVehicle | null;
  fulfilment: FulfilmentOption;
  promoCode?: string;
  customerNote?: string;
}): string {
  const { items, products, vehicle, fulfilment, promoCode = '', customerNote = '' } = params;
  const summary = calculateCartSummary(items, products, promoCode);

  const lines: string[] = [
    'Hello Kriss Auto Ventures,',
    'I would like to make a Ford parts/accessories order enquiry:',
    '',
  ];

  if (vehicle) {
    lines.push(`Selected Vehicle: ${formatVehicleName(vehicle)} (${vehicle.engine})`);
  } else {
    lines.push('Selected Vehicle: Not specified yet (will confirm with VIN)');
  }

  lines.push(`Fulfilment Preference: ${FULFILMENT_LABELS[fulfilment]}`);
  lines.push('');
  lines.push('Selected Items:');

  items.forEach((item, index) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return;
    const unitLabel =
      product.priceNgn !== null
        ? `${formatNaira(product.priceNgn)} each (demo est.)`
        : 'Request Price';
    lines.push(
      `${index + 1}. ${product.name} | Ref: ${product.demoRef} | Qty: ${item.quantity} | ${unitLabel}`
    );
  });

  lines.push('');
  lines.push(
    `Estimated Subtotal (Demo Pricing): ${formatNaira(summary.pricedSubtotalNgn)}${
      summary.hasRequestPriceItems ? ' + Request Price item(s)' : ''
    }`
  );

  if (summary.appliedPromo) {
    lines.push(
      `Demo Code Applied: ${summary.appliedPromo.code} (-${formatNaira(summary.discountAmountNgn)})`
    );
    lines.push(`Estimated Total (Demo): ${formatNaira(summary.estimatedTotalNgn)}`);
  }

  if (customerNote.trim()) {
    lines.push('');
    lines.push(`Additional Note: ${customerNote.trim()}`);
  }

  lines.push('');
  lines.push('Please confirm current availability, final pricing, and VIN fitment.');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(params: Parameters<typeof buildWhatsAppOrderMessage>[0]): string {
  const message = buildWhatsAppOrderMessage(params);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
