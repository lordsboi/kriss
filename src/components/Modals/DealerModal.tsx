import React, { useEffect } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../../data/assets';
import { useUI } from '../../context/UIContext';
import { buildWhatsAppEnquiryUrl } from '../../utils/whatsapp';

export function DealerModal() {
  const { dealerModalOpen, setDealerModalOpen } = useUI();

  useEffect(() => {
    if (!dealerModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDealerModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [dealerModalOpen, setDealerModalOpen]);

  if (!dealerModalOpen) return null;

  const whatsappDirectionsUrl = buildWhatsAppEnquiryUrl(
    'Hello Kriss Auto Ventures, I would like directions and availability confirmation for visiting your parts counter at 15 Cole Street, Surulere/Ojuelegba, Lagos.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dealer-modal-title"
      onClick={() => setDealerModalOpen(false)}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A1A2E] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#FDF2F6]/80">Lagos Parts Counter</p>
            <h2 id="dealer-modal-title" className="text-lg font-bold mt-0.5">
              {BRAND_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDealerModalOpen(false)}
            aria-label="Close parts counter details"
            className="p-2 text-white/75 hover:text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#950740] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#777777]">Address</p>
                <p className="text-sm font-medium text-[#1A1A2E] mt-0.5">{BRAND_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#950740] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#777777]">Telephone / WhatsApp</p>
                <a
                  href={`tel:${BRAND_INFO.phoneTel}`}
                  className="text-sm font-semibold text-[#1A1A2E] hover:text-[#950740] font-mono-tabular mt-0.5 block"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#950740] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#777777]">Email</p>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-sm font-medium text-[#1A1A2E] hover:text-[#950740] mt-0.5 block"
                >
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1A1A2E]">
                <Clock className="w-4 h-4 text-[#950740]" aria-hidden="true" />
                <span>Business Hours (Placeholder — Confirm Before Visit)</span>
              </div>
              <dl className="mt-2 space-y-1 text-xs text-[#555555]">
                <div className="flex justify-between">
                  <dt>Monday – Friday</dt>
                  <dd className="font-mono-tabular">To be confirmed by store</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Saturday</dt>
                  <dd className="font-mono-tabular">To be confirmed by store</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Sunday</dt>
                  <dd className="font-mono-tabular">Closed / Enquiry Only</dd>
                </div>
              </dl>
              <p className="text-[11px] text-[#777777] mt-2">
                Please message ahead on WhatsApp to confirm part stock and counter availability.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4">
            {/* Stylised Lagos Location Visual Card (no external tile failures) */}
            <div className="rounded-xl bg-[#F4F4F4] border border-neutral-200 p-5 flex flex-col justify-between min-h-[210px] relative overflow-hidden">
              <svg
                viewBox="0 0 320 180"
                className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                aria-hidden="true"
              >
                <path d="M0 45 H320 M0 110 H320 M75 0 V180 M195 0 V180" stroke="#9CA3AF" strokeWidth="1.5" />
                <path d="M20 165 L140 90 L280 25" stroke="#950740" strokeWidth="3" fill="none" strokeDasharray="5 4" />
              </svg>
              <div className="relative z-10">
                <span className="text-[11px] font-semibold text-[#950740]">
                  Surulere / Ojuelegba Axis · Lagos
                </span>
                <p className="text-sm font-bold text-[#1A1A2E] mt-1">15 Cole Street</p>
                <p className="text-xs text-[#555555] mt-0.5">
                  Accessible from Ojuelegba Roundabout &amp; Western Avenue.
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 pt-4">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    '15 Cole Street, Surulere Ojuelegba, Lagos, Nigeria'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:border-[#950740] hover:text-[#950740] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Map Directions</span>
                </a>
              </div>
            </div>

            <a
              href={whatsappDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Directions &amp; Parts Enquiry</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
