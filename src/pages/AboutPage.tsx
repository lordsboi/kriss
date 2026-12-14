import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Headphones,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { BRAND_INFO, GENERATED_IMAGES } from '../data/assets';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';
import { ProductImage } from '../components/ProductCard/ProductImage';

const WHY_SHOP_CARDS = [
  {
    icon: Wrench,
    title: 'Ford Parts Specialization',
    description:
      'Focused exclusively on Ford platforms—from F-150 and Ranger pickups to Explorer, Edge, Escape, Focus, and Fiesta.',
  },
  {
    icon: Headphones,
    title: 'Product Assistance',
    description:
      'Unsure about an ECU calibration, gearbox assembly, or shock fitment? Speak directly with our Lagos counter team.',
  },
  {
    icon: ShoppingBag,
    title: 'Convenient Ordering',
    description:
      'Build your parts list online, select your Ford model, and send a structured WhatsApp order enquiry in one click.',
  },
  {
    icon: Compass,
    title: 'Nationwide Enquiries',
    description:
      'Serving drivers and workshops in Surulere, across Lagos, and via coordinated interstate waybill enquiries nationwide.',
  },
];

export function AboutPage() {
  usePageMeta(
    'About Kriss Auto Ventures Nigeria | Ford Spare Parts Lagos',
    'Learn about Kriss Auto Ventures Nigeria, specializing in Ford spare parts, engines, gearboxes, brainboxes, and accessories in Surulere/Ojuelegba, Lagos.'
  );

  const whatsappUrl = buildWhatsAppEnquiryUrl(
    'Hello Kriss Auto Ventures, I read about your Ford spare parts services and would like to make an enquiry.'
  );

  return (
    <div className="bg-white">
      <section className="bg-[#1A1A2E] text-white py-16 sm:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#FDF2F6]/80">
              About Kriss Auto Ventures Nigeria
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Dedicated Ford Parts &amp; Accessories Retail in Lagos.
            </h1>
            <p className="text-base text-white/80 leading-relaxed max-w-2xl">
              Operating from 15 Cole Street, Surulere/Ojuelegba, Lagos, Kriss Auto Ventures helps
              Ford owners, independent mechanics, and fleet teams across Nigeria source the right
              mechanical, electrical, and exterior components without guesswork.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-sm font-semibold transition-colors"
              >
                <span>Browse Parts Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 hover:bg-white hover:text-[#1A1A2E] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Talk to Our Team</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <ProductImage
                src={GENERATED_IMAGES.studioEngineAssembly}
                alt="Precision Ford V6 engine and transmission assembly"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-[1360px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-neutral-200 space-y-3">
            <Wrench className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">Focused Ford Coverage</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              We focus on core Ford models driven across Nigeria—including Explorer, Edge, Escape,
              F-150, Ranger, Focus, Fiesta, EcoSport, Bronco, Mustang, and Maverick.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-neutral-200 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">Clear Enquiry Process</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Rather than guessing complex part numbers, customers build a cart or send their VIN
              over WhatsApp so our counter verifies compatibility before dispatch.
            </p>
          </div>
          <div className="p-6 rounded-xl border border-neutral-200 space-y-3">
            <MapPin className="w-6 h-6 text-[#950740]" aria-hidden="true" />
            <h2 className="text-lg font-bold text-[#1A1A2E]">Lagos Counter &amp; Nationwide Reach</h2>
            <p className="text-sm text-[#555555] leading-relaxed">
              Visit us at {BRAND_INFO.address} or coordinate Lagos dispatch and interstate waybill
              enquiries directly via {BRAND_INFO.phoneDisplay}.
            </p>
          </div>
        </div>

        {/* Why Shop With Kriss Auto Ventures */}
        <div className="mt-14 pt-12 border-t border-neutral-200">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] tracking-tight">
              Why Shop With Kriss Auto Ventures?
            </h2>
            <p className="text-sm text-[#777777] mt-1.5">
              Practical, straightforward Ford component support from our Lagos counter.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_SHOP_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-[#F4F4F4]/60 rounded-xl border border-neutral-200/90 p-6 space-y-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#FDF2F6] text-[#950740] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-[#1A1A2E]">{card.title}</h3>
                  <p className="text-sm text-[#555555] leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disclosures, Privacy, Terms & Accessibility */}
        <div id="disclosures" className="mt-16 pt-12 border-t border-neutral-200 scroll-mt-28">
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4">
            Storefront Disclosures, Terms &amp; Accessibility
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#555555] leading-relaxed">
            <div className="space-y-2">
              <h3 className="font-bold text-[#1A1A2E]">Independent Retail Disclosure</h3>
              <p>
                Kriss Auto Ventures Nigeria is an independent automotive spare parts and accessories
                retailer. Ford model names and vehicle series are referenced solely to assist
                customers with component identification and compatibility enquiries.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-[#1A1A2E]">Demonstration Pricing &amp; Privacy</h3>
              <p>
                Prices, demo promo codes, and reference identifiers displayed in this catalogue are
                illustrative estimates. Vehicle selection and shopping cart items are stored locally
                in your browser&apos;s LocalStorage; no payment card details are collected on this
                platform.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
