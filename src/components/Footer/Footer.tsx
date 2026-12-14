import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Search } from 'lucide-react';
import { BRAND_INFO } from '../../data/assets';
import { useUI } from '../../context/UIContext';
import { buildWhatsAppEnquiryUrl } from '../../utils/whatsapp';

const POPULAR_SEARCHES = [
  'Ford F-150 Brake Pads',
  'Ford Explorer ECU',
  'Ford Ranger Shock Absorber',
  'Ford Oil Filter',
  'Ford Automatic Gearbox',
  'All-Weather Floor Mats',
];

export function Footer() {
  const navigate = useNavigate();
  const { setDealerModalOpen, addRecentSearch } = useUI();
  const [footerSearch, setFooterSearch] = useState('');

  const handleFooterSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerSearch.trim()) return;
    addRecentSearch(footerSearch.trim());
    navigate(`/catalog?q=${encodeURIComponent(footerSearch.trim())}`);
    setFooterSearch('');
  };

  const whatsappContactUrl = buildWhatsAppEnquiryUrl(
    'Hello Kriss Auto Ventures, I would like to speak with your team about a Ford spare part or accessory.'
  );

  return (
    <footer className="bg-[#1A1A2E] text-white mt-12">
      {/* Top Footer Search & Contact Bar */}
      <div className="border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-sm font-bold text-white">Search Ford Parts &amp; Accessories</p>
            <form onSubmit={handleFooterSearch} className="relative max-w-xl">
              <Search
                className="w-4 h-4 text-white/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={footerSearch}
                onChange={(e) => setFooterSearch(e.target.value)}
                placeholder="Search part name, Ford model, or demo reference..."
                aria-label="Footer catalogue search"
                className="w-full pl-11 pr-24 py-3 rounded-full bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#950740] focus:bg-white/15"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 px-5 py-1.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/65">
              <span className="font-semibold text-white/85">Popular:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    addRecentSearch(term);
                    navigate(`/catalog?q=${encodeURIComponent(term)}`);
                  }}
                  className="hover:text-[#FDF2F6] hover:underline underline-offset-2 transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-2.5">
            <p className="text-sm font-bold text-white">Need help locating a specific Ford part?</p>
            <p className="text-xs text-white/70">
              Speak directly with Kriss Auto Ventures in Surulere/Ojuelegba, Lagos.
            </p>
            <div className="flex flex-wrap lg:justify-end gap-3 pt-1">
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-white text-xs font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Five Navigation Columns */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Column 1: Ford Vehicles */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-white/90 mb-4">
            Ford Vehicles
          </h3>
          <ul className="space-y-2 text-xs text-white/70">
            {['F-150', 'Ranger', 'Explorer', 'Escape', 'Edge', 'Bronco', 'Mustang', 'Focus'].map(
              (model) => (
                <li key={model}>
                  <Link
                    to={`/catalog?model=${encodeURIComponent(model)}`}
                    className="hover:text-[#FDF2F6] hover:underline underline-offset-2 transition-colors"
                  >
                    Ford {model} Parts
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Column 2: Parts & Accessories */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-white/90 mb-4">
            Parts &amp; Accessories
          </h3>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <Link
                to="/catalog?department=parts&category=engine-components"
                className="hover:text-[#FDF2F6]"
              >
                Ford Engines &amp; Components
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?department=parts&category=gearboxes-transmissions"
                className="hover:text-[#FDF2F6]"
              >
                Gearboxes &amp; Transmissions
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?department=parts&category=brainboxes-ecus"
                className="hover:text-[#FDF2F6]"
              >
                Brainboxes &amp; ECUs
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?department=parts&category=braking-systems"
                className="hover:text-[#FDF2F6]"
              >
                Braking Systems
              </Link>
            </li>
            <li>
              <Link to="/categories" className="hover:text-[#FDF2F6]">
                All 12 Parts Departments
              </Link>
            </li>
            <li>
              <Link to="/accessories" className="hover:text-[#FDF2F6]">
                Ford Accessories Storefront
              </Link>
            </li>
            <li>
              <Link
                to="/catalog?department=accessories&category=floor-mats"
                className="hover:text-[#FDF2F6]"
              >
                All-Weather Floor Mats
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Support */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-white/90 mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <Link to="/contact" className="hover:text-[#FDF2F6]">
                Contact Parts Counter
              </Link>
            </li>
            <li>
              <Link to="/find-part" className="hover:text-[#FDF2F6]">
                Find a Specific Part
              </Link>
            </li>
            <li>
              <Link to="/fitment" className="hover:text-[#FDF2F6]">
                Vehicle Fitment &amp; Compatibility
              </Link>
            </li>
            <li>
              <Link to="/delivery" className="hover:text-[#FDF2F6]">
                Lagos &amp; Interstate Delivery
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#FDF2F6]">
                Frequently Asked Questions
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-[#FDF2F6]">
                Shopping Cart &amp; WhatsApp Order
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact & Location */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-white/90 mb-4">
            Contact &amp; Location
          </h3>
          <ul className="space-y-3 text-xs text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FDF2F6] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{BRAND_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#FDF2F6] shrink-0" aria-hidden="true" />
              <a href={`tel:${BRAND_INFO.phoneTel}`} className="hover:text-white font-mono-tabular">
                {BRAND_INFO.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#FDF2F6] shrink-0" aria-hidden="true" />
              <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-white break-all">
                {BRAND_INFO.email}
              </a>
            </li>
            <li className="pt-1 space-y-1">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                Instagram: {BRAND_INFO.instagramHandle}
              </a>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-white"
              >
                Facebook: {BRAND_INFO.facebookName}
              </a>
            </li>
          </ul>
        </div>

        {/* Column 5: About Kriss Auto Ventures */}
        <div>
          <h3 className="text-xs font-bold tracking-wider uppercase text-white/90 mb-4">
            About Kriss Auto Ventures
          </h3>
          <p className="text-xs text-white/70 leading-relaxed">
            Dedicated Ford automotive spare parts and accessories retail in Lagos, Nigeria. Serving
            Ford owners and workshops with practical parts sourcing and direct WhatsApp ordering.
          </p>
          <div className="mt-4 flex flex-col items-start gap-2 text-xs">
            <Link to="/about" className="text-[#FDF2F6] font-semibold hover:underline">
              About Our Business
            </Link>
            <button
              type="button"
              onClick={() => setDealerModalOpen(true)}
              className="text-white/75 hover:text-white cursor-pointer"
            >
              Parts Counter &amp; Map Details
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Disclosures Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/60">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.fullName}. Independent Ford spare parts &amp;
            accessories retailer. Ford model names are referenced for fitment identification only.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/about#disclosures" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about#disclosures" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/about#disclosures" className="hover:text-white transition-colors">
              Disclosures
            </Link>
            <Link to="/about#disclosures" className="hover:text-white transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
