import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Search, Send, Wrench } from 'lucide-react';
import { useVehicle } from '../context/VehicleContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatVehicleName } from '../utils/fitment';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const COMMON_REQUESTS = [
  'Complete Ford Engine / Long-Block',
  'Automatic Gearbox / Torque Converter',
  'Powertrain Brainbox / ECU (PCM)',
  'Front Grille, Headlamp or Bumper',
  'A/C Compressor & Radiator',
  'Suspension Control Arms & Shocks',
];

export function FindPartPage() {
  usePageMeta(
    'Find a Specific Ford Part | Kriss Auto Ventures',
    'Request assistance sourcing specific Ford engines, gearboxes, brainboxes, or body components directly via WhatsApp.'
  );

  const { selectedVehicle } = useVehicle();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleInfo, setVehicleInfo] = useState(
    selectedVehicle ? `${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine})` : ''
  );
  const [vin, setVin] = useState('');
  const [partQuery, setPartQuery] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !partQuery.trim()) {
      setError('Please enter your name and describe the Ford part you need.');
      return;
    }
    setError('');
    const msg = [
      'Hello Kriss Auto Ventures,',
      'I would like help sourcing a specific Ford component:',
      `Name: ${name.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : '',
      vehicleInfo.trim() ? `Vehicle: ${vehicleInfo.trim()}` : '',
      vin.trim() ? `VIN / Chassis Number: ${vin.trim()}` : '',
      `Part Needed: ${partQuery.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedUrl(buildWhatsAppEnquiryUrl(msg));
  };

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
              <span className="text-white font-medium">Find a Part</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Find a Specific Ford Part
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Can&apos;t see the exact component in our online catalogue? Share your vehicle details
              and VIN below to generate a structured sourcing enquiry on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-[1360px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 bg-[#FAFAFA] border border-neutral-200 rounded-2xl p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#1A1A2E]">Part Sourcing Request</h2>
          <p className="text-xs sm:text-sm text-[#777777] mt-1">
            Provide as much detail as possible—VIN numbers help us match ECUs and transmissions
            accurately.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <p role="alert" className="p-3 rounded-lg bg-[#FDF2F6] text-xs font-medium text-[#950740]">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fp-name" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Your Name
                </label>
                <input
                  id="fp-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <div>
                <label htmlFor="fp-phone" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  id="fp-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0803 000 0000"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fp-vehicle" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Ford Model &amp; Year
                </label>
                <input
                  id="fp-vehicle"
                  type="text"
                  value={vehicleInfo}
                  onChange={(e) => setVehicleInfo(e.target.value)}
                  placeholder="e.g. 2018 Ford Explorer Limited"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <div>
                <label htmlFor="fp-vin" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  17-Digit VIN / Chassis (Optional)
                </label>
                <input
                  id="fp-vin"
                  type="text"
                  value={vin}
                  onChange={(e) => setVin(e.target.value)}
                  placeholder="e.g. 1FM5K8F8..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm font-mono-tabular uppercase focus:outline-none focus:border-[#950740]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="fp-part" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                Part Description or Reference Number
              </label>
              <textarea
                id="fp-part"
                rows={4}
                value={partQuery}
                onChange={(e) => setPartQuery(e.target.value)}
                placeholder="Describe the component, condition preference (New or Tokunbo), or mechanic notes..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm focus:outline-none focus:border-[#950740]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A2E] hover:bg-[#950740] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Generate WhatsApp Enquiry</span>
              </button>

              {preparedUrl && (
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
              )}
            </div>
          </form>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl border border-neutral-200 space-y-4">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-[#950740]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#1A1A2E]">Quick-Fill Common Requests</h2>
            </div>
            <p className="text-xs text-[#777777]">
              Click an item below to prefill your sourcing description:
            </p>
            <div className="space-y-2">
              {COMMON_REQUESTS.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setPartQuery(label)}
                  className="w-full text-left px-4 py-2.5 rounded-lg bg-[#F4F4F4] hover:bg-[#FDF2F6] hover:text-[#950740] text-xs font-semibold text-[#1A1A2E] transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FDF2F6] space-y-3">
            <h3 className="text-sm font-bold text-[#950740]">Prefer browsing first?</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Search our demonstration catalogue for filters, brake pads, shocks, alternators, ECUs,
              and accessories.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Browse Catalogue</span>
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}
