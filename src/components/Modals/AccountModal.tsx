import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CarFront, Heart, Package, ShoppingBag, User, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { useVehicle } from '../../context/VehicleContext';
import { formatNaira } from '../../utils/catalog';
import { formatVehicleName } from '../../utils/fitment';

type AccountTab = 'signin' | 'register' | 'profile' | 'saved' | 'orders';

export function AccountModal() {
  const { accountModalOpen, setAccountModalOpen, setVehicleModalOpen, pushToast } = useUI();
  const { selectedVehicle } = useVehicle();
  const { savedProductIds, addToCart, toggleSavedProduct } = useCart();

  const [activeTab, setActiveTab] = useState<AccountTab>('signin');
  const [demoSignedInUser, setDemoSignedInUser] = useState<{
    name: string;
    email: string;
    phone: string;
  } | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!accountModalOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAccountModalOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [accountModalOpen, setAccountModalOpen]);

  if (!accountModalOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => savedProductIds.includes(p.id));

  const handleDemoSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setFormError('Please enter both an email address and password for the local demo preview.');
      return;
    }
    setFormError('');
    setDemoSignedInUser({
      name: email.split('@')[0] || 'Demo Customer',
      email: email.trim(),
      phone: 'Not provided',
    });
    setActiveTab('profile');
    pushToast({
      title: 'Demo Account Preview Active',
      description: 'Local preview session started. No remote authentication is connected.',
      tone: 'info',
    });
  };

  const handleDemoRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setFormError('Enter your name, email, and a 6+ character demo password.');
      return;
    }
    setFormError('');
    setDemoSignedInUser({
      name: fullName.trim(),
      email: email.trim(),
      phone: phone.trim() || 'Not provided',
    });
    setActiveTab('profile');
    pushToast({
      title: 'Demo Profile Created Locally',
      description: 'Stored only in memory for this demonstration session.',
      tone: 'info',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A2E]/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={() => setAccountModalOpen(false)}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden border border-neutral-200 animate-fade-slide-up max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#1A1A2E] text-white flex items-center justify-between">
          <div>
            <h2 id="account-modal-title" className="text-base font-bold">
              Customer Account (Demo Interface)
            </h2>
            <p className="text-xs text-white/75 mt-0.5">
              Preview layout only — no live backend authentication is connected
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAccountModalOpen(false)}
            aria-label="Close account modal"
            className="p-2 text-white/75 hover:text-white rounded-full cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3 border-b border-neutral-200 flex items-center gap-1 overflow-x-auto bg-[#FAFAFA]">
          {(
            [
              { id: 'signin', label: 'Sign In' },
              { id: 'register', label: 'Create Account' },
              { id: 'profile', label: 'Profile & Vehicle' },
              { id: 'saved', label: `Saved (${savedProducts.length})` },
              { id: 'orders', label: 'Enquiry History' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setFormError('');
              }}
              className={`px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'border-[#950740] text-[#950740]'
                  : 'border-transparent text-[#777777] hover:text-[#1A1A2E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-5 p-3 rounded-lg bg-[#FDF2F6] text-xs text-[#6F0530]">
            <strong>Demonstration Notice:</strong> This account panel demonstrates future customer
            portal capabilities. Orders and stock checks are currently handled directly via WhatsApp
            or at our Lagos counter.
          </div>

          {activeTab === 'signin' && (
            <form onSubmit={handleDemoSignIn} className="space-y-4 max-w-md">
              {formError && (
                <p role="alert" className="text-xs font-medium text-[#950740]">
                  {formError}
                </p>
              )}
              <div>
                <label htmlFor="acc-email" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Email Address
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <div>
                <label htmlFor="acc-pass" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Password (Demo Preview)
                </label>
                <input
                  id="acc-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter demo password"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Preview Sign In (Demo)
              </button>
            </form>
          )}

          {activeTab === 'register' && (
            <form onSubmit={handleDemoRegister} className="space-y-4 max-w-md">
              {formError && (
                <p role="alert" className="text-xs font-medium text-[#950740]">
                  {formError}
                </p>
              )}
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Chinedu Okafor"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>
                <div>
                  <label htmlFor="reg-phone" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0803 000 0000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="reg-pass" className="block text-xs font-semibold text-[#1A1A2E] mb-1">
                  Password (Demo Preview)
                </label>
                <input
                  id="reg-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 text-sm focus:outline-none focus:border-[#950740]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#950740] hover:bg-[#6F0530] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Create Demo Profile
              </button>
            </form>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl border border-neutral-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#F4F4F4] flex items-center justify-center text-[#950740]">
                    <User className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#1A1A2E]">
                      {demoSignedInUser ? demoSignedInUser.name : 'Guest Browser Session'}
                    </p>
                    <p className="text-xs text-[#777777]">
                      {demoSignedInUser
                        ? `${demoSignedInUser.email} · ${demoSignedInUser.phone}`
                        : 'Sign in above to preview local customer profile details'}
                    </p>
                  </div>
                </div>
                {demoSignedInUser && (
                  <button
                    type="button"
                    onClick={() => setDemoSignedInUser(null)}
                    className="text-xs font-semibold text-[#950740] hover:underline cursor-pointer"
                  >
                    End Preview
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl border border-neutral-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-[#FDF2F6] flex items-center justify-center text-[#950740]">
                    <CarFront className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#777777]">Saved Garage Vehicle</p>
                    <p className="text-sm font-bold text-[#1A1A2E] mt-0.5">
                      {selectedVehicle
                        ? `${formatVehicleName(selectedVehicle)} (${selectedVehicle.engine})`
                        : 'No Ford vehicle selected yet'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAccountModalOpen(false);
                    setVehicleModalOpen(true);
                  }}
                  className="px-4 py-2 rounded-full border border-neutral-300 text-xs font-semibold text-[#1A1A2E] hover:border-[#950740] hover:text-[#950740] cursor-pointer"
                >
                  {selectedVehicle ? 'Change' : 'Select'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div>
              {savedProducts.length === 0 ? (
                <div className="py-10 text-center">
                  <Heart className="w-8 h-8 text-neutral-300 mx-auto mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#1A1A2E]">No saved products yet</p>
                  <p className="text-xs text-[#777777] mt-1">
                    Use the heart button on any part or accessory to save it for later reference.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedProducts.map((product) => (
                    <div
                      key={product.id}
                      className="p-3.5 rounded-xl border border-neutral-200 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <Link
                          to={`/product/${product.id}`}
                          onClick={() => setAccountModalOpen(false)}
                          className="text-sm font-semibold text-[#1A1A2E] hover:text-[#950740] block truncate"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-[#777777] font-mono-tabular mt-0.5">
                          {product.demoRef} · {formatNaira(product.priceNgn)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart(product.id, 1);
                            pushToast({ title: 'Added to Cart', description: product.name, tone: 'success' });
                          }}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#950740] text-white text-xs font-semibold cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSavedProduct(product.id)}
                          aria-label={`Remove ${product.name} from saved items`}
                          className="text-xs text-[#777777] hover:text-[#950740] px-2 py-1 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="py-8 text-center">
              <Package className="w-8 h-8 text-neutral-300 mx-auto mb-2" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#1A1A2E]">
                Order &amp; Enquiry History Layout (Demo)
              </p>
              <p className="text-xs text-[#777777] mt-1 max-w-md mx-auto">
                When connected to a backend, past Ford spare part orders, invoices, and interstate
                waybill references will appear here. Currently, enquiries are initiated directly on
                WhatsApp from your shopping cart.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
