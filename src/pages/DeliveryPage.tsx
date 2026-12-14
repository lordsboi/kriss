import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, MapPin, MessageCircle, Truck } from 'lucide-react';
import { BRAND_INFO } from '../data/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

export function DeliveryPage() {
  usePageMeta(
    'Collection & Delivery Information | Kriss Auto Ventures',
    'Learn about parts counter pickup in Lagos, Lagos dispatch coordination, and interstate waybill enquiries across Nigeria.'
  );

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    'Hello Kriss Auto Ventures, I would like to confirm delivery or pickup arrangements for a Ford part.'
  );

  return (
    <div className="bg-white">
      <section className="bg-[#1A1A2E] text-white py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-3">
            <nav aria-label="Breadcrumb" className="text-xs text-white/65 flex items-center gap-2">
              <Link to="/parts" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-medium">Delivery Information</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Collection &amp; Delivery Across Nigeria
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Whether you are picking up from our Lagos parts counter or arranging transport to
              another state, all logistics and dispatch quotes are confirmed directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 max-w-[1360px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-neutral-200 space-y-3">
            <MapPin className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">1. Parts Counter Collection</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Confirm part availability ahead of time and inspect or collect your Ford component at{' '}
              {BRAND_INFO.address}
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-neutral-200 space-y-3">
            <Truck className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">2. Lagos Dispatch</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Dispatch rider or van coordination within Lagos Mainland and Island is arranged once
              component weight, stock status, and delivery address are confirmed.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-neutral-200 space-y-3">
            <Compass className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">3. Interstate Waybill Enquiries</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Customers in Abuja, Port Harcourt, Enugu, Ibadan, Kano, and nationwide can coordinate
              waybill transport details and fees directly with our counter team.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-2xl bg-[#F4F4F4] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-xl font-bold text-[#1A1A2E]">Confirm Delivery Options Before Paying</h2>
            <p className="text-sm text-[#555555]">
              Speak with our team on {BRAND_INFO.phoneDisplay} for accurate weight, packaging, and
              dispatch fee quotes before finalizing your order.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
