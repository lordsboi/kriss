import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Award,
  CarFront,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../../data/assets';
import { VEHICLE_MODELS } from '../../data/vehicles';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatNaira } from '../../utils/catalog';
import { formatVehicleName } from '../../utils/fitment';
import { SmartSearchBar } from '../Search/SmartSearchBar';

const ANNOUNCEMENTS = [
  'Shop Genuine Ford Spare Parts at Kriss Auto Ventures.',
  'Convenient Parts Enquiries Across Nigeria.',
  'Looking for a Specific Ford Component? Talk to Our Team.',
];

type DropdownKey = 'vehicles' | 'shop' | 'accessories' | 'support' | 'about' | null;

const SHOP_LINKS = [
  { label: 'All Parts & Catalogue', to: '/catalog' },
  { label: 'All 12 Departments', to: '/categories' },
  { label: 'Engines', to: '/catalog?department=parts&category=engine-components' },
  { label: 'Gearboxes', to: '/catalog?department=parts&category=gearboxes-transmissions' },
  { label: 'Brainboxes / ECUs', to: '/catalog?department=parts&category=brainboxes-ecus' },
  { label: 'Braking Systems', to: '/catalog?department=parts&category=braking-systems' },
  { label: 'Electrical Components', to: '/catalog?department=parts&category=electrical-systems' },
  { label: 'Suspension & Filters', to: '/catalog?department=parts&category=suspension-steering' },
];

const ACCESSORIES_LINKS = [
  { label: 'Exterior', to: '/catalog?department=accessories&category=exterior-accessories' },
  { label: 'Interior', to: '/catalog?department=accessories&category=interior-accessories' },
  { label: 'Electronics', to: '/catalog?department=accessories&category=electronics' },
  { label: 'Performance', to: '/catalog?department=accessories&category=performance-parts' },
  { label: 'Wheels', to: '/catalog?department=accessories&category=wheels-accessories' },
  { label: 'Cargo', to: '/catalog?department=accessories&category=cargo-solutions' },
  { label: 'Floor Mats', to: '/catalog?department=accessories&category=floor-mats' },
];

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedVehicle } = useVehicle();
  const { summary } = useCart();
  const {
    setVehicleModalOpen,
    setCartDrawerOpen,
    setDealerModalOpen,
    setAccountModalOpen,
    setOfferModalOpen,
    setRewardsModalOpen,
  } = useUI();

  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (announcementPaused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [announcementPaused]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleOutside);
    };
  }, []);

  const prevAnnouncement = () =>
    setAnnouncementIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  const nextAnnouncement = () =>
    setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);

  const isVehiclesActive = location.pathname === '/fitment';
  const isPartsActive =
    location.pathname === '/' ||
    location.pathname === '/parts' ||
    location.pathname === '/catalog' ||
    location.pathname === '/categories';
  const isAccessoriesActive = location.pathname === '/accessories';
  const isAboutActive = location.pathname === '/about';
  const isContactActive =
    location.pathname === '/contact' ||
    location.pathname === '/find-part' ||
    location.pathname === '/delivery' ||
    location.pathname === '/faq';

  return (
    <div ref={navRef} className="w-full bg-white z-40">
      {/* A. Top Announcement Bar */}
      <div
        className="w-full bg-[#F4F4F4] border-b border-neutral-200/80 text-[#1A1A2E]"
        onMouseEnter={() => setAnnouncementPaused(true)}
        onMouseLeave={() => setAnnouncementPaused(false)}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={prevAnnouncement}
            aria-label="Previous announcement"
            className="p-1 text-[#777777] hover:text-[#950740] transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center gap-3 min-w-0 text-center">
            <p className="truncate font-medium text-[#1A1A2E] transition-opacity duration-200">
              {ANNOUNCEMENTS[announcementIndex]}
            </p>
            <button
              type="button"
              onClick={() => setOfferModalOpen(true)}
              className="hidden sm:inline-block shrink-0 font-semibold text-[#950740] hover:text-[#6F0530] underline underline-offset-2 cursor-pointer"
            >
              Offer Details
            </button>
          </div>

          <button
            type="button"
            onClick={nextAnnouncement}
            aria-label="Next announcement"
            className="p-1 text-[#777777] hover:text-[#950740] transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* B. Primary Navigation */}
      <header
        className={`sticky top-0 z-40 bg-white border-b border-neutral-200 transition-shadow duration-200 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-3.5 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Brand Wordmark & Custom Automotive Emblem */}
          <Link
            to="/parts"
            className="flex items-center gap-2 sm:gap-3 min-w-0 shrink group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#950740] rounded-md"
          >
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#950740] text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
              aria-hidden="true"
            >
              <svg viewBox="0 0 32 32" className="w-4 h-4 sm:w-5 sm:h-5" fill="none">
                <path
                  d="M6 22L10.5 10H15L12.8 15.6L19.4 10H25L17.2 16.3L22.5 22H17.6L13.5 17.5L11.8 22H6Z"
                  fill="currentColor"
                />
                <rect x="6" y="24.5" width="20" height="2" rx="1" fill="currentColor" opacity="0.65" />
              </svg>
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-display font-extrabold text-[13px] sm:text-base tracking-tight text-[#1A1A2E] whitespace-nowrap truncate">
                KRISS AUTO VENTURES
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.07em] sm:tracking-[0.12em] text-[#777777] mt-1 whitespace-nowrap truncate">
                FORD PARTS &amp; ACCESSORIES
              </span>
            </span>
          </Link>

          {/* Desktop 5-Item Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8 h-full"
          >
            {/* Vehicles */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('vehicles')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'vehicles'}
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'vehicles' ? null : 'vehicles')
                }
                className={`flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isVehiclesActive || activeDropdown === 'vehicles'
                    ? 'text-[#950740] border-[#950740]'
                    : 'text-[#1A1A2E] border-transparent hover:text-[#950740]'
                }`}
              >
                <span>Vehicles</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Shop */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('shop')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'shop'}
                onClick={() => setActiveDropdown(activeDropdown === 'shop' ? null : 'shop')}
                className={`flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isPartsActive || activeDropdown === 'shop'
                    ? 'text-[#950740] border-[#950740]'
                    : 'text-[#1A1A2E] border-transparent hover:text-[#950740]'
                }`}
              >
                <span>Shop</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Accessories */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('accessories')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'accessories'}
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'accessories' ? null : 'accessories')
                }
                className={`flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isAccessoriesActive || activeDropdown === 'accessories'
                    ? 'text-[#950740] border-[#950740]'
                    : 'text-[#1A1A2E] border-transparent hover:text-[#950740]'
                }`}
              >
                <span>Accessories</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Support & Service */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('support')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'support'}
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'support' ? null : 'support')
                }
                className={`flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isContactActive || activeDropdown === 'support'
                    ? 'text-[#950740] border-[#950740]'
                    : 'text-[#1A1A2E] border-transparent hover:text-[#950740]'
                }`}
              >
                <span>Support &amp; Service</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* About Us */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('about')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={activeDropdown === 'about'}
                onClick={() => setActiveDropdown(activeDropdown === 'about' ? null : 'about')}
                className={`flex items-center gap-1 text-sm font-semibold whitespace-nowrap shrink-0 py-2 border-b-2 transition-colors cursor-pointer ${
                  isAboutActive || activeDropdown === 'about'
                    ? 'text-[#950740] border-[#950740]'
                    : 'text-[#1A1A2E] border-transparent hover:text-[#950740]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </nav>

          {/* Right Section: Account + Cart + Mobile Toggle */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAccountModalOpen(true)}
              aria-label="Open customer account"
              className="p-1.5 sm:p-2 text-[#1A1A2E] hover:text-[#950740] hover:bg-[#FDF2F6] rounded-full transition-colors cursor-pointer"
            >
              <User className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Open shopping cart with ${summary.itemCount} items`}
              className="flex items-center gap-2 px-2 sm:pl-2.5 sm:pr-3.5 py-1.5 rounded-full border border-neutral-200 hover:border-[#950740] bg-white transition-colors cursor-pointer group"
            >
              <span className="relative flex items-center justify-center">
                <ShoppingBag
                  className="w-4 h-4 text-[#1A1A2E] group-hover:text-[#950740] transition-colors"
                  aria-hidden="true"
                />
                <span
                  data-testid="cart-badge-count"
                  className="ml-1 min-w-[20px] h-5 px-1.5 rounded-full bg-[#950740] text-white text-[11px] font-bold tabular-nums flex items-center justify-center"
                >
                  {summary.itemCount}
                </span>
              </span>
              <span className="hidden sm:inline text-xs font-bold tabular-nums text-[#1A1A2E] whitespace-nowrap">
                {summary.itemCount > 0 ? formatNaira(summary.estimatedTotalNgn) : 'Cart'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-1.5 sm:p-2 text-[#1A1A2E] hover:text-[#950740] rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Mega Dropdown Panels */}
        {activeDropdown && (
          <div
            onMouseEnter={() => setActiveDropdown(activeDropdown)}
            onMouseLeave={() => setActiveDropdown(null)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-neutral-200 shadow-lg z-50 animate-fade-in"
          >
            <div className="max-w-[1360px] mx-auto px-6 py-7">
              {activeDropdown === 'vehicles' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#1A1A2E]">Browse by Ford Model</h3>
                      <p className="text-xs text-[#777777] mt-0.5">
                        Select a model to filter parts or open the full year/trim fitment selector.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        to="/fitment"
                        onClick={() => setActiveDropdown(null)}
                        className="px-4 py-2 rounded-full border border-[#950740] text-[#950740] hover:bg-[#FDF2F6] text-xs font-semibold transition-colors"
                      >
                        Fitment Guide Page
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveDropdown(null);
                          setVehicleModalOpen(true);
                        }}
                        className="px-4 py-2 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Open Fitment Selector
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {VEHICLE_MODELS.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setActiveDropdown(null);
                          navigate(`/catalog?model=${encodeURIComponent(v.model)}`);
                        }}
                        className="text-left px-3.5 py-2.5 rounded-lg border border-neutral-200/80 hover:border-[#950740] hover:bg-[#FDF2F6]/40 transition-colors cursor-pointer"
                      >
                        <p className="text-sm font-semibold text-[#1A1A2E]">
                          {v.make} {v.model}
                        </p>
                        <p className="text-xs text-[#777777] mt-0.5">{v.bodyStyle}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeDropdown === 'shop' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8">
                    <h3 className="text-sm font-bold text-[#1A1A2E] mb-3">
                      Ford Spare Parts Departments
                    </h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                      {SHOP_LINKS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={() => setActiveDropdown(null)}
                          className="py-1.5 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium transition-colors flex items-center justify-between border-b border-neutral-100"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#777777]" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4 bg-[#FDF2F6] rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#950740]">Parts Assistance</p>
                      <p className="text-base font-bold text-[#1A1A2E] mt-1">
                        Confirm Exact Fitment by VIN
                      </p>
                      <p className="text-xs text-[#555555] mt-2 leading-relaxed">
                        Share your chassis number with our Surulere counter team to confirm exact
                        Ford engine, gearbox, or ECU compatibility.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDropdown(null);
                        setDealerModalOpen(true);
                      }}
                      className="mt-4 self-start px-4 py-2 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Parts Counter Details
                    </button>
                  </div>
                </div>
              )}

              {activeDropdown === 'accessories' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-8">
                    <h3 className="text-sm font-bold text-[#1A1A2E] mb-3">
                      Ford Accessories Storefront
                    </h3>
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                      <Link
                        to="/accessories"
                        onClick={() => setActiveDropdown(null)}
                        className="py-1.5 text-sm font-semibold text-[#950740] hover:text-[#6F0530] flex items-center justify-between border-b border-neutral-100"
                      >
                        <span>Explore Accessories Storefront</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {ACCESSORIES_LINKS.map((item) => (
                        <Link
                          key={item.label}
                          to={item.to}
                          onClick={() => setActiveDropdown(null)}
                          className="py-1.5 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium transition-colors flex items-center justify-between border-b border-neutral-100"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#777777]" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4 bg-[#F4F4F4] rounded-xl p-5">
                    <p className="text-xs font-semibold text-[#950740]">Tailored Upgrades</p>
                    <p className="text-base font-bold text-[#1A1A2E] mt-1">
                      Make Every Drive Your Own
                    </p>
                    <p className="text-xs text-[#555555] mt-2 leading-relaxed">
                      From all-weather TPE floor liners to overland roof cargo systems and
                      performance brake rotors for Ford pickups and SUVs.
                    </p>
                    <Link
                      to="/accessories"
                      onClick={() => setActiveDropdown(null)}
                      className="mt-4 inline-block px-4 py-2 rounded-full bg-[#1A1A2E] hover:bg-[#950740] text-white text-xs font-semibold transition-colors"
                    >
                      Visit Accessories
                    </Link>
                  </div>
                </div>
              )}

              {activeDropdown === 'support' && (
                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-[#1A1A2E] mb-2">Customer Support</h3>
                    <Link
                      to="/contact"
                      onClick={() => setActiveDropdown(null)}
                      className="block py-1 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium"
                    >
                      Contact Us
                    </Link>
                    <Link
                      to="/find-part"
                      onClick={() => setActiveDropdown(null)}
                      className="block py-1 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium"
                    >
                      Find a Part
                    </Link>
                    <Link
                      to="/fitment"
                      onClick={() => setActiveDropdown(null)}
                      className="block py-1 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium"
                    >
                      Vehicle Compatibility
                    </Link>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-[#1A1A2E] mb-2">
                      Ordering &amp; Dispatch
                    </h3>
                    <Link
                      to="/delivery"
                      onClick={() => setActiveDropdown(null)}
                      className="block py-1 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium"
                    >
                      Delivery Information
                    </Link>
                    <Link
                      to="/faq"
                      onClick={() => setActiveDropdown(null)}
                      className="block py-1 text-sm text-[#1A1A2E] hover:text-[#950740] font-medium"
                    >
                      Frequently Asked Questions
                    </Link>
                  </div>
                  <div className="bg-[#F4F4F4] rounded-xl p-4">
                    <p className="text-xs font-semibold text-[#950740]">Lagos Parts Counter</p>
                    <p className="text-sm font-semibold text-[#1A1A2E] mt-1">
                      {BRAND_INFO.address}
                    </p>
                    <p className="text-xs text-[#555555] mt-1">
                      Phone / WhatsApp: {BRAND_INFO.phoneDisplay}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveDropdown(null);
                        setDealerModalOpen(true);
                      }}
                      className="mt-3 text-xs font-semibold text-[#950740] hover:underline cursor-pointer"
                    >
                      View Location &amp; Directions
                    </button>
                  </div>
                </div>
              )}

              {activeDropdown === 'about' && (
                <div className="grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-7">
                    <h3 className="text-sm font-bold text-[#1A1A2E]">
                      About Kriss Auto Ventures Nigeria
                    </h3>
                    <p className="text-sm text-[#555555] mt-2 leading-relaxed">
                      Located at 15 Cole Street, Surulere/Ojuelegba, Lagos, Kriss Auto Ventures
                      specializes in sourcing and supplying Ford spare parts and automotive
                      accessories for private owners, mechanics, and fleet managers across Nigeria.
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <Link
                        to="/about"
                        onClick={() => setActiveDropdown(null)}
                        className="px-5 py-2 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors"
                      >
                        Our Story &amp; Specialization
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setActiveDropdown(null)}
                        className="text-xs font-semibold text-[#1A1A2E] hover:text-[#950740]"
                      >
                        Visit Our Counter
                      </Link>
                    </div>
                  </div>
                  <div className="col-span-5 bg-[#FDF2F6] rounded-xl p-5">
                    <p className="text-xs font-semibold text-[#950740]">Direct Contact</p>
                    <p className="text-sm font-bold text-[#1A1A2E] mt-1">{BRAND_INFO.phoneDisplay}</p>
                    <p className="text-xs text-[#555555] mt-0.5">{BRAND_INFO.email}</p>
                    <p className="text-xs text-[#555555] mt-2">
                      Instagram: {BRAND_INFO.instagramHandle} · Facebook: {BRAND_INFO.facebookName}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-5 space-y-5 max-h-[75vh] overflow-y-auto animate-fade-in">
            <div className="grid grid-cols-2 gap-2">
              <Link
                to="/parts"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Home Storefront
              </Link>
              <Link
                to="/catalog"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Full Catalogue
              </Link>
              <Link
                to="/categories"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Departments
              </Link>
              <Link
                to="/accessories"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Accessories
              </Link>
              <Link
                to="/fitment"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Compatibility
              </Link>
              <Link
                to="/find-part"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Find a Part
              </Link>
              <Link
                to="/delivery"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Delivery Info
              </Link>
              <Link
                to="/faq"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                FAQ
              </Link>
              <Link
                to="/about"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                className="px-3.5 py-2.5 rounded-lg bg-[#F4F4F4] text-sm font-semibold text-[#1A1A2E]"
              >
                Contact Counter
              </Link>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#777777] mb-2">Shop Departments</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                {SHOP_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="py-1 text-[#1A1A2E] hover:text-[#950740]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setVehicleModalOpen(true);
                }}
                className="flex-1 px-4 py-2.5 rounded-full bg-[#950740] text-white text-xs font-semibold cursor-pointer"
              >
                {selectedVehicle ? 'Change Vehicle' : 'Select Your Vehicle'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDealerModalOpen(true);
                }}
                className="flex-1 px-4 py-2.5 rounded-full border border-neutral-300 text-[#1A1A2E] text-xs font-semibold cursor-pointer"
              >
                Parts Counter
              </button>
            </div>
          </div>
        )}
      </header>

      {/* C. Secondary Utility Bar (sticky on desktop, normal flow on mobile to respect 15% mobile sticky cap) */}
      <div className="md:sticky md:top-[64px] lg:top-[72px] z-30 bg-[#FAFAFA] border-b border-neutral-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-2.5 flex flex-col md:flex-row md:items-center gap-2.5 md:gap-4">
          {/* Left: Select Your Vehicle */}
          <div className="flex items-center justify-between md:justify-start gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setVehicleModalOpen(true)}
              data-testid="utility-vehicle-button"
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer max-w-full ${
                selectedVehicle
                  ? 'bg-[#FDF2F6] text-[#950740] border border-[#950740]/30 hover:bg-[#950740] hover:text-white'
                  : 'bg-[#1A1A2E] text-white hover:bg-[#950740]'
              }`}
            >
              <CarFront className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-[210px] sm:max-w-[260px]">
                {selectedVehicle ? formatVehicleName(selectedVehicle) : 'Select Your Vehicle'}
              </span>
              {selectedVehicle && (
                <span className="text-[11px] opacity-80 underline ml-1 shrink-0">Change</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDealerModalOpen(true)}
              className="md:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A2E] hover:text-[#950740] cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#950740]" aria-hidden="true" />
              <span>Lagos Counter</span>
            </button>
          </div>

          {/* Center: Smart Global Search */}
          <div className="flex-1 min-w-0">
            <SmartSearchBar />
          </div>

          {/* Right: Kriss Rewards + Parts Counter */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setRewardsModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A2E] hover:text-[#950740] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#950740]" aria-hidden="true" />
              <span>Kriss Rewards</span>
            </button>
            <span className="h-4 w-px bg-neutral-300" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setDealerModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1A1A2E] hover:text-[#950740] transition-colors whitespace-nowrap cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#950740]" aria-hidden="true" />
              <span>Parts Counter</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
