import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Info, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { BRAND_INFO } from '../../data/assets';
import { DEMO_PROMO_CODES, getProductById } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatNaira } from '../../utils/catalog';
import { checkProductFitment } from '../../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../../utils/whatsapp';
import { ProductImage } from '../ProductCard/ProductImage';

export function InfoModals() {
  const {
    offerModalOpen,
    setOfferModalOpen,
    rewardsModalOpen,
    setRewardsModalOpen,
    quickViewProductId,
    setQuickViewProductId,
    setCartDrawerOpen,
    pushToast,
    toasts,
    dismissToast,
  } = useUI();

  const { selectedVehicle } = useVehicle();
  const { addToCart } = useCart();

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOfferModalOpen(false);
        setRewardsModalOpen(false);
        setQuickViewProductId(null);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [setOfferModalOpen, setRewardsModalOpen, setQuickViewProductId]);

  const quickViewProduct = quickViewProductId ? getProductById(quickViewProductId) : undefined;
  const quickFitment = quickViewProduct
    ? checkProductFitment(quickViewProduct, selectedVehicle)
    : null;

  return (
    <>
      {/* Offer Details Modal */}
      {offerModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-details-title"
          onClick={() => setOfferModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#1A1A2E] text-white flex items-center justify-between">
              <h2 id="offer-details-title" className="text-base font-bold">
                Storefront &amp; Enquiry Details
              </h2>
              <button
                type="button"
                onClick={() => setOfferModalOpen(false)}
                aria-label="Close offer details"
                className="p-1.5 text-white/75 hover:text-white rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 space-y-4 text-sm text-[#555555]">
              <p className="leading-relaxed">
                Kriss Auto Ventures Nigeria assists private Ford drivers, workshops, and fleet
                operators with parts sourcing and counter enquiries from Surulere/Ojuelegba, Lagos.
              </p>
              <ul className="space-y-2 text-xs text-[#1A1A2E]">
                <li className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    All catalogue prices and part references shown on this site are clearly labelled
                    demonstration estimates pending live confirmation.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Delivery options (counter collection, Lagos dispatch, or interstate waybill) and
                    applicable dispatch fees are confirmed directly on WhatsApp ({BRAND_INFO.phoneDisplay}).
                  </span>
                </li>
              </ul>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setOfferModalOpen(false)}
                  className="px-5 py-2 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kriss Rewards Modal */}
      {rewardsModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rewards-modal-title"
          onClick={() => setRewardsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#950740] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5" aria-hidden="true" />
                <h2 id="rewards-modal-title" className="text-base font-bold">
                  Kriss Rewards Programme (Configurable)
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRewardsModalOpen(false)}
                aria-label="Close rewards modal"
                className="p-1.5 text-white/80 hover:text-white rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[#555555] leading-relaxed">
                Kriss Rewards is a configurable Kriss Auto Ventures customer loyalty initiative for
                returning drivers and Lagos workshops. It is independent of any manufacturer loyalty
                programme.
              </p>
              <div className="p-4 rounded-xl bg-[#FDF2F6] space-y-2">
                <p className="text-xs font-bold text-[#950740]">
                  Demo Promo Codes Available in Cart
                </p>
                {DEMO_PROMO_CODES.map((promo) => (
                  <div
                    key={promo.code}
                    className="flex items-center justify-between text-xs text-[#1A1A2E] py-1 border-b border-[#950740]/10 last:border-b-0"
                  >
                    <span className="font-mono-tabular font-semibold">{promo.code}</span>
                    <span className="text-[#555555]">{promo.label}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-2.5">
                <Link
                  to="/cart"
                  onClick={() => setRewardsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold"
                >
                  Open Cart
                </Link>
                <button
                  type="button"
                  onClick={() => setRewardsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:bg-[#F4F4F4] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick View Product Modal */}
      {quickViewProduct && quickFitment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
          onClick={() => setQuickViewProductId(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-[#F4F4F4] aspect-[4/3] md:aspect-auto relative">
                <ProductImage
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  imagePosition={quickViewProduct.imagePosition}
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-xs font-semibold text-[#777777]">
                      {quickViewProduct.categoryName} · {quickViewProduct.condition}
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuickViewProductId(null)}
                      aria-label="Close product quick view"
                      className="p-1 text-[#777777] hover:text-[#1A1A2E] cursor-pointer"
                    >
                      <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                  <h2 id="quick-view-title" className="text-xl font-bold text-[#1A1A2E] mt-1">
                    {quickViewProduct.name}
                  </h2>
                  <p className="text-xs font-mono-tabular text-[#777777] mt-1">
                    Ref: {quickViewProduct.demoRef} (Demo) · {quickViewProduct.availability}
                  </p>
                  <p className="text-xl font-bold font-mono-tabular text-[#950740] mt-3">
                    {formatNaira(quickViewProduct.priceNgn)}
                    {quickViewProduct.priceNgn !== null && (
                      <span className="text-xs font-sans font-normal text-[#777777] ml-1.5">
                        Demo est.
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-[#555555] mt-3 leading-relaxed">
                    {quickViewProduct.shortDescription}
                  </p>
                  <div className="mt-4 p-3 rounded-lg bg-[#F4F4F4] text-xs text-[#1A1A2E]">
                    <p className="font-semibold">{quickFitment.label}</p>
                    <p className="text-[#555555] mt-0.5">{quickFitment.detail}</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct.id, 1);
                        setQuickViewProductId(null);
                        setCartDrawerOpen(true);
                        pushToast({
                          title: 'Added to Cart',
                          description: quickViewProduct.name,
                          tone: 'success',
                        });
                      }}
                      className="py-2.5 px-4 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </button>
                    <Link
                      to={`/product/${quickViewProduct.id}`}
                      onClick={() => setQuickViewProductId(null)}
                      className="py-2.5 px-4 rounded-full border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white text-xs font-semibold text-center transition-colors"
                    >
                      Full Details
                    </Link>
                  </div>
                  <a
                    href={buildWhatsAppEnquiryUrl(
                      `Hello Kriss Auto Ventures, I would like to enquire about ${quickViewProduct.name} (Ref: ${quickViewProduct.demoRef}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 rounded-full bg-[#F4F4F4] hover:bg-[#FDF2F6] text-[#1A1A2E] hover:text-[#950740] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification Stack */}
      <div
        aria-live="polite"
        className="fixed bottom-5 left-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-[#1A1A2E] text-white rounded-xl shadow-xl border border-white/10 px-4 py-3 flex items-start gap-3 animate-fade-slide-up"
          >
            <CheckCircle2 className="w-4 h-4 text-[#FDF2F6] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold">{toast.title}</p>
              {toast.description && (
                <p className="text-[11px] text-white/75 mt-0.5 line-clamp-2">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-white/60 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
