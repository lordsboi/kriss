import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const FAQS = [
  {
    q: 'How do I confirm a part fits my exact Ford model?',
    a: 'Use the Vehicle Compatibility selector to browse illustrative matches, then share your 17-character VIN / chassis number when messaging our team on WhatsApp (0803 851 5680) so we can verify exact fitment.',
  },
  {
    q: 'Can I enquire about Ford engines, gearboxes, and brainboxes not listed online?',
    a: 'Yes. Visit the Find a Part page or message our team directly on WhatsApp with your Ford model, year, and part description.',
  },
  {
    q: 'Do Ford ECUs / Brainboxes require programming?',
    a: 'Yes. Powertrain Control Modules (PCM / ECU) must match your vehicle hardware calibration and typically require PATS immobilizer pairing by an experienced Ford auto-electrician.',
  },
  {
    q: 'How do collection and delivery enquiries work outside Lagos?',
    a: 'Customers can collect at 15 Cole Street, Surulere/Ojuelegba, Lagos, request Lagos dispatch coordination, or arrange interstate waybill quotes across Nigeria directly with our team.',
  },
  {
    q: 'Are prices and part references shown on the website final?',
    a: 'Prices and part references shown in this storefront are clearly marked demonstration estimates. Final live pricing and stock availability are confirmed directly by Kriss Auto Ventures.',
  },
];

export function FaqPage() {
  usePageMeta(
    'Frequently Asked Questions | Kriss Auto Ventures',
    'Answers to common questions about Ford spare-part fitment, VIN verification, brainboxes, WhatsApp ordering, and Nigerian waybill delivery.'
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const whatsappUrl = buildWhatsAppEnquiryUrl(
    'Hello Kriss Auto Ventures, I have a question about a Ford spare part.'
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
              <span className="text-white font-medium">Frequently Asked Questions</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Clear answers on Ford VIN checks, ECU calibration, WhatsApp ordering, and nationwide
              delivery enquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-[1000px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-2xl overflow-hidden">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="bg-white">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#1A1A2E]">{item.q}</span>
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

        <div className="p-6 sm:p-8 rounded-2xl bg-[#FDF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#1A1A2E]">Still have a question?</h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-1">
              Chat directly with our team or submit a specific part sourcing request.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/find-part"
              className="px-5 py-2.5 rounded-full border border-[#950740] text-[#950740] hover:bg-[#950740] hover:text-white text-xs font-semibold transition-colors"
            >
              Find a Part
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
