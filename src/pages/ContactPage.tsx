import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND_INFO } from '../data/assets';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatVehicleName } from '../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const FAQS = [
  {
    q: 'How do I confirm a part fits my exact Ford model?',
    a: 'Use the Select Your Vehicle tool to browse illustrative matches, then share your 17-character VIN / chassis number when messaging our team on WhatsApp (0803 851 5680) so we can verify exact fitment.',
  },
  {
    q: 'Can I enquire about Ford engines, gearboxes, and brainboxes not listed online?',
    a: 'Yes. Use the Find a Part form on this page or message our Lagos counter directly on WhatsApp with your vehicle model, year, and part description.',
  },
  {
    q: 'How do collection and delivery enquiries work outside Lagos?',
    a: 'Customers can collect at 15 Cole Street, Surulere/Ojuelegba, Lagos, request Lagos dispatch coordination, or arrange interstate waybill quotes across Nigeria directly with our team.',
  },
  {
    q: 'Are prices shown on the website final?',
    a: 'Prices and part references shown in this storefront are clearly marked demonstration estimates. Final live pricing and availability are confirmed directly by Kriss Auto Ventures.',
  },
];

export function ContactPage() {
  usePageMeta(
    'Contact Kriss Auto Ventures | Ford Parts Counter Surulere Lagos',
    'Contact Kriss Auto Ventures at 15 Cole Street, Surulere/Ojuelegba, Lagos or WhatsApp 0803 851 5680 for Ford spare parts and accessories enquiries.'
  );

  const { selectedVehicle } = useVehicle();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleText, setVehicleText] = useState(
    selectedVehicle ? `${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine})` : ''
  );
  const [partNeeded, setPartNeeded] = useState('');
  const [formError, setFormError] = useState('');
  const [generatedWhatsappUrl, setGeneratedWhatsappUrl] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !partNeeded.trim()) {
      setFormError('Please provide your name and describe the Ford part you are looking for.');
      return;
    }
    setFormError('');
    const message = [
      'Hello Kriss Auto Ventures,',
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      vehicleText.trim() ? `Ford Vehicle / VIN: ${vehicleText.trim()}` : '',
      `Part Requested: ${partNeeded.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setGeneratedWhatsappUrl(buildWhatsAppEnquiryUrl(message));
  };

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-16">
        {/* Header & Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#950740]">
                Support &amp; Parts Counter
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1A1A2E] tracking-tight mt-2">
                Talk to Kriss Auto Ventures.
              </h1>
              <p className="text-sm sm:text-base text-[#555555] mt-3 leading-relaxed">
                Visit our Surulere/Ojuelegba parts counter or send a direct WhatsApp message for
                Ford spare parts sourcing, VIN checks, and nationwide enquiries.
              </p>
            </div>

            <div className="space-y-4 border-t border-neutral-200 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#777777]">Lagos Counter Address</p>
                  <p className="font-semibold text-[#1A1A2E]">{BRAND_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#777777]">Phone / WhatsApp</p>
                  <a
                    href={`tel:${BRAND_INFO.phoneTel}`}
                    className="font-bold font-mono-tabular text-[#1A1A2E] hover:text-[#950740]"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#950740] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-[#777777]">Email</p>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="font-semibold text-[#1A1A2E] hover:text-[#950740]"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Find a Part Enquiry Form */}
          <div
            id="enquiry-form"
            className="lg:col-span-7 bg-[#FAFAFA] border border-neutral-200 rounded-2xl p-6 sm:p-8 scroll-mt-28"
          >
            <h2 className="text-xl font-bold text-[#1A1A2E]">Find a Specific Ford Part</h2>
            <p className="text-xs sm:text-sm text-[#777777] mt-1">
              Complete the details below to generate a pre-filled WhatsApp enquiry for our team.
            </p>

            <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-4">
              {formError && (
                <p
                  role="alert"
                  className="p-3 rounded-lg bg-[#FDF2F6] text-xs font-medium text-[#950740]"
                >
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0803 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="c-vehicle" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Ford Model, Year &amp; VIN (Optional)
                </label>
                <input
                  id="c-vehicle"
                  type="text"
                  value={vehicleText}
                  onChange={(e) => setVehicleText(e.target.value)}
                  placeholder="e.g. 2019 Ford Explorer XLT 3.5L V6"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>

              <div>
                <label htmlFor="c-part" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Part(s) You Are Looking For
                </label>
                <textarea
                  id="c-part"
                  rows={3}
                  value={partNeeded}
                  onChange={(e) => setPartNeeded(e.target.value)}
                  placeholder="Describe the component, part number, or symptoms..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A2E] hover:bg-[#950740] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Prepare WhatsApp Enquiry</span>
                </button>

                {generatedWhatsappUrl && (
                  <a
                    href={generatedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open Prepared WhatsApp Message</span>
                  </a>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Delivery Information */}
        <section id="delivery-info" className="pt-12 border-t border-neutral-200 scroll-mt-28">
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">
            Collection &amp; Delivery Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-[#F4F4F4]">
              <h3 className="text-base font-bold text-[#1A1A2E]">1. Surulere Counter Collection</h3>
              <p className="text-sm text-[#555555] mt-2 leading-relaxed">
                Confirm stock via WhatsApp and inspect your component in person at 15 Cole Street,
                Surulere/Ojuelegba, Lagos.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#F4F4F4]">
              <h3 className="text-base font-bold text-[#1A1A2E]">2. Lagos Dispatch</h3>
              <p className="text-sm text-[#555555] mt-2 leading-relaxed">
                Dispatch coordination across Mainland and Island locations is quoted directly once
                item weight and availability are confirmed.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#F4F4F4]">
              <h3 className="text-base font-bold text-[#1A1A2E]">3. Interstate Waybill Enquiries</h3>
              <p className="text-sm text-[#555555] mt-2 leading-relaxed">
                Enquiries from Abuja, Port Harcourt, Enugu, Ibadan, Kano, and other states are
                supported via transport waybill arrangements agreed on WhatsApp.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="pt-12 border-t border-neutral-200 scroll-mt-28">
          <h2 className="text-2xl font-bold text-[#1A1A2E] mb-6">Frequently Asked Questions</h2>
          <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#1A1A2E]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#950740] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#555555] leading-relaxed">{item.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
