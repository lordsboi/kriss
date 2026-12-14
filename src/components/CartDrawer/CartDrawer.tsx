import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatNaira } from '../../utils/catalog';
import { buildWhatsAppOrderUrl } from '../../utils/whatsapp';
import { ProductImage } from '../ProductCard/ProductImage';

export function CartDrawer() {
  const { cartDrawerOpen, setCartDrawerOpen } = useUI();
  const { items, summary, fulfilment, promoCode, updateQuantity, removeFromCart } = useCart();
  const { selectedVehicle } = useVehicle();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  const whatsappUrl = buildWhatsAppOrderUrl({
    items,
    products: PRODUCTS,
    vehicle: selectedVehicle,
    fulfilment,
    promoCode,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1A2E]/50 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
      onClick={() => setCartDrawerOpen(false)}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#950740]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#1A1A2E]">
              Your Cart ({summary.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping cart"
            className="p-2 rounded-full text-[#777777] hover:text-[#1A1A2E] hover:bg-[#F4F4F4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#FDF2F6] text-[#950740] flex items-center justify-center mb-4">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-base font-bold text-[#1A1A2E]">Your cart is empty.</p>
            <p className="text-sm text-[#777777] mt-1">
              Explore our range of Ford parts and accessories.
            </p>
            <Link
              to="/catalog"
              onClick={() => setCartDrawerOpen(false)}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto divide-y divide-neutral-100 px-6">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <div key={item.productId} className="py-4 flex gap-3.5">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="w-20 h-16 rounded-lg overflow-hidden bg-[#F4F4F4] shrink-0"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        imagePosition={product.imagePosition}
                        className="w-full h-full"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${product.id}`}
                        onClick={() => setCartDrawerOpen(false)}
                        className="text-sm font-semibold text-[#1A1A2E] hover:text-[#950740] line-clamp-2"
                      >
                        {product.name}
                      </Link>
                      <p className="text-[11px] font-mono-tabular text-[#777777] mt-0.5">
                        {product.demoRef}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-neutral-200 rounded-full">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="p-1.5 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold font-mono-tabular">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, item.quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="p-1.5 text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-xs font-bold font-mono-tabular text-[#1A1A2E]">
                          {product.priceNgn !== null
                            ? formatNaira(product.priceNgn * item.quantity)
                            : 'Request Price'}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name} from cart`}
                          className="p-1.5 text-[#777777] hover:text-[#950740] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-neutral-200 p-6 bg-[#FAFAFA] space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-[#555555]">
                  <span>Estimated Subtotal (Demo)</span>
                  <span className="font-mono-tabular font-semibold text-[#1A1A2E]">
                    {formatNaira(summary.pricedSubtotalNgn)}
                  </span>
                </div>
                {summary.hasRequestPriceItems && (
                  <p className="text-[11px] text-[#777777]">
                    Includes item(s) marked &ldquo;Request Price&rdquo; — confirmed on WhatsApp.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <Link
                  to="/cart"
                  onClick={() => setCartDrawerOpen(false)}
                  className="w-full py-2.5 px-5 rounded-full border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-xs font-semibold text-center transition-colors"
                >
                  View Full Cart &amp; Fulfilment Options
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Proceed to WhatsApp Order</span>
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
