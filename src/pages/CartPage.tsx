import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CarFront,
  Info,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { DEMO_PROMO_CODES, PRODUCTS } from '../data/products';
import { FulfilmentOption } from '../types';
import { useCart } from '../context/CartContext';
import { useUI } from '../context/UIContext';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatNaira } from '../utils/catalog';
import { formatVehicleName } from '../utils/fitment';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  FULFILMENT_LABELS,
  resolvePromoCode,
} from '../utils/whatsapp';
import { ProductImage } from '../components/ProductCard/ProductImage';

export function CartPage() {
  usePageMeta(
    'Shopping Cart & WhatsApp Order | Kriss Auto Ventures',
    'Review your selected Ford spare parts and accessories, choose Lagos pickup or delivery preference, and send your order enquiry via WhatsApp.'
  );

  const {
    items,
    summary,
    fulfilment,
    promoCode,
    updateQuantity,
    removeFromCart,
    clearCart,
    setFulfilment,
    setPromoCode,
  } = useCart();
  const { selectedVehicle } = useVehicle();
  const { setVehicleModalOpen, pushToast } = useUI();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoFeedback, setPromoFeedback] = useState('');
  const [customerNote, setCustomerNote] = useState('');

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = promoInput.trim().toUpperCase();
    if (!trimmed) {
      setPromoCode('');
      setPromoFeedback('');
      return;
    }
    const found = resolvePromoCode(trimmed);
    if (!found) {
      setPromoFeedback(
        `Code "${trimmed}" is not recognized. Try demo codes: ${DEMO_PROMO_CODES.map((p) => p.code).join(', ')}.`
      );
      return;
    }
    setPromoCode(found.code);
    setPromoFeedback(`Applied ${found.code}: ${found.label}.`);
    pushToast({
      title: 'Demo Promo Code Applied',
      description: `${found.code} (${found.discountPercent}% estimate adjustment)`,
      tone: 'success',
    });
  };

  if (items.length === 0) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-[#FDF2F6] text-[#950740] flex items-center justify-center mx-auto mb-5">
          <ShoppingBag className="w-7 h-7" aria-hidden="true" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
          YOUR CART IS EMPTY.
        </h1>
        <p className="text-sm sm:text-base text-[#777777] mt-2 max-w-md mx-auto">
          Explore our range of Ford parts and accessories.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/accessories"
            className="px-7 py-3.5 rounded-full border border-neutral-300 text-[#1A1A2E] hover:border-[#1A1A2E] text-sm font-semibold transition-colors"
          >
            Explore Accessories
          </Link>
        </div>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    products: PRODUCTS,
    vehicle: selectedVehicle,
    fulfilment,
    promoCode,
    customerNote,
  });

  const whatsappPreviewText = buildWhatsAppOrderMessage({
    items,
    products: PRODUCTS,
    vehicle: selectedVehicle,
    fulfilment,
    promoCode,
    customerNote,
  });

  return (
    <div className="bg-white py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-neutral-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] tracking-tight">
              Shopping Cart ({summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'})
            </h1>
            <p className="text-sm text-[#777777] mt-1">
              Review your Ford components and generate a structured WhatsApp enquiry to our Lagos
              counter.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              clearCart();
              pushToast({ title: 'Cart Cleared', tone: 'info' });
            }}
            className="text-xs font-semibold text-[#777777] hover:text-[#950740] cursor-pointer"
          >
            Clear All Items
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items + Fulfilment */}
          <div className="lg:col-span-8 space-y-6">
            {/* Active Vehicle Bar */}
            <div className="p-4 rounded-xl bg-[#F4F4F4] border border-neutral-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <CarFront className="w-5 h-5 text-[#950740] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#777777]">
                    Vehicle Included in WhatsApp Order
                  </p>
                  <p className="text-sm font-bold text-[#1A1A2E]">
                    {selectedVehicle
                      ? `${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine})`
                      : 'No vehicle selected yet'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVehicleModalOpen(true)}
                className="px-4 py-2 rounded-full bg-white border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:border-[#950740] hover:text-[#950740] cursor-pointer"
              >
                {selectedVehicle ? 'Change Vehicle' : 'Select Vehicle'}
              </button>
            </div>

            {/* Itemized List */}
            <div className="border border-neutral-200 rounded-2xl divide-y divide-neutral-200 overflow-hidden bg-white">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div key={item.productId} className="p-5 flex flex-col sm:flex-row gap-4">
                    <Link
                      to={`/product/${product.id}`}
                      className="w-full sm:w-32 aspect-[4/3] rounded-xl overflow-hidden bg-[#F4F4F4] shrink-0"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        imagePosition={product.imagePosition}
                        className="w-full h-full"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#777777]">
                            {product.categoryName} <span aria-hidden="true">·</span>{' '}
                            {product.condition}
                          </p>
                          <Link
                            to={`/product/${product.id}`}
                            className="text-base font-bold text-[#1A1A2E] hover:text-[#950740] mt-0.5 block"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs font-mono-tabular text-[#777777] mt-1">
                            Ref: {product.demoRef} (Demo)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-2 text-[#777777] hover:text-[#950740] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="inline-flex items-center border border-neutral-300 rounded-full">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${product.name}`}
                            className="p-2 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="px-3.5 text-xs font-bold font-mono-tabular">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, item.quantity + 1)}
                            aria-label={`Increase quantity for ${product.name}`}
                            className="p-2 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-[#777777] tabular-nums">
                            Unit: {formatNaira(product.priceNgn)}
                          </p>
                          <p className="text-base font-bold tabular-nums text-[#1A1A2E]">
                            {product.priceNgn !== null
                              ? formatNaira(product.priceNgn * item.quantity)
                              : 'Request Price'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Fulfilment Preference Selector */}
            <div className="p-6 rounded-2xl border border-neutral-200 space-y-4">
              <h2 className="text-base font-bold text-[#1A1A2E]">
                Collection / Delivery Preference
              </h2>
              <div className="space-y-2.5">
                {(Object.keys(FULFILMENT_LABELS) as FulfilmentOption[]).map((optionKey) => (
                  <label
                    key={optionKey}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                      fulfilment === optionKey
                        ? 'border-[#950740] bg-[#FDF2F6]/40'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfilment"
                      value={optionKey}
                      checked={fulfilment === optionKey}
                      onChange={() => setFulfilment(optionKey)}
                      className="mt-0.5 accent-[#950740]"
                    />
                    <span className="text-sm font-medium text-[#1A1A2E]">
                      {FULFILMENT_LABELS[optionKey]}
                    </span>
                  </label>
                ))}
              </div>

              <div>
                <label
                  htmlFor="cart-vin-note"
                  className="block text-xs font-semibold text-[#1A1A2E] mb-1.5"
                >
                  Optional VIN / Chassis Number or Delivery City Note
                </label>
                <input
                  id="cart-vin-note"
                  type="text"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="e.g. VIN 1FTEW1EP... or Dispatch to Lekki / Abuja"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
            </div>
          </div>

          {/* Right: Order Summary & WhatsApp Order */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-36">
            <div className="p-6 rounded-2xl border border-neutral-200 bg-[#FAFAFA] space-y-5">
              <h2 className="text-lg font-bold text-[#1A1A2E]">Estimated Order Summary</h2>

              {/* Demo Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label htmlFor="promo-code" className="block text-xs font-semibold text-[#1A1A2E]">
                  Promo Code (Demo)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag
                      className="w-3.5 h-3.5 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      id="promo-code"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Try KRISS5 or FLEET10"
                      className="w-full pl-8 pr-3 py-2 rounded-lg border border-neutral-300 bg-white text-xs font-mono-tabular uppercase focus:outline-none focus:border-[#950740]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#1A1A2E] hover:bg-[#950740] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="text-[11px] font-medium text-[#950740]">{promoFeedback}</p>
                )}
              </form>

              <dl className="space-y-2.5 text-sm border-t border-neutral-200 pt-4">
                <div className="flex justify-between text-[#555555]">
                  <dt>Estimated Subtotal (Demo)</dt>
                  <dd className="tabular-nums font-semibold text-[#1A1A2E]">
                    {formatNaira(summary.pricedSubtotalNgn)}
                  </dd>
                </div>

                {summary.appliedPromo && (
                  <div className="flex justify-between text-emerald-700 text-xs">
                    <dt>
                      Demo Adjustment ({summary.appliedPromo.code} · {summary.discountPercent}%)
                    </dt>
                    <dd className="tabular-nums font-semibold">
                      -{formatNaira(summary.discountAmountNgn)}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between text-[#555555] text-xs">
                  <dt>Delivery / Waybill Fee</dt>
                  <dd>Quoted on confirmation</dd>
                </div>

                <div className="flex justify-between text-base font-extrabold text-[#1A1A2E] pt-3 border-t border-neutral-200">
                  <dt>Estimated Total (Demo)</dt>
                  <dd data-testid="cart-estimated-total" className="tabular-nums text-[#950740]">
                    {formatNaira(summary.estimatedTotalNgn)}
                  </dd>
                </div>
              </dl>

              {summary.hasRequestPriceItems && (
                <p className="text-xs text-[#6F0530] bg-[#FDF2F6] p-3 rounded-lg">
                  One or more items are marked <strong>Request Price</strong> and will be quoted
                  directly by our parts counter on WhatsApp.
                </p>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-order-cta"
                className="w-full py-3.5 px-6 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Proceed to WhatsApp Order</span>
              </a>

              <div className="flex items-start gap-2 text-[11px] text-[#777777] leading-relaxed">
                <Info className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  No online payment is charged here. Clicking above opens WhatsApp (+234 803 851
                  5680) with your itemized parts list so Kriss Auto Ventures can confirm live stock
                  and final pricing.
                </p>
              </div>
            </div>

            {/* Transparent Preview of Encoded WhatsApp Message */}
            <details className="rounded-xl border border-neutral-200 bg-white p-4 text-xs">
              <summary className="font-semibold text-[#1A1A2E] cursor-pointer">
                Preview WhatsApp Order Message
              </summary>
              <pre className="mt-3 whitespace-pre-wrap font-mono-tabular text-[11px] text-[#555555] bg-[#F4F4F4] p-3 rounded-lg overflow-x-auto">
                {whatsappPreviewText}
              </pre>
            </details>
          </aside>
        </div>
      </div>
    </div>
  );
}
