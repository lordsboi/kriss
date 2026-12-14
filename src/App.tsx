import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import { VehicleProvider } from './context/VehicleContext';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { FeedbackTab } from './components/FeedbackTab/FeedbackTab';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';
import { AccountModal } from './components/Modals/AccountModal';
import { DealerModal } from './components/Modals/DealerModal';
import { InfoModals } from './components/Modals/InfoModals';
import { PageTransitionBar } from './components/PageLoader/PageTransitionBar';
import { VehicleSelectorModal } from './components/VehicleSelector/VehicleSelectorModal';
import { AboutPage } from './pages/AboutPage';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';
import { DeliveryPage } from './pages/DeliveryPage';
import { FaqPage } from './pages/FaqPage';
import { FindPartPage } from './pages/FindPartPage';
import { FitmentPage } from './pages/FitmentPage';
import { PartsPage } from './pages/PartsPage';
import { ProductPage } from './pages/ProductPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A2E]">
      <PageTransitionBar />
      <ScrollManager />
      <Header />
      <main key={`${location.pathname}${location.search}`} className="flex-1 animate-page-enter">
        <Routes>
          <Route path="/" element={<Navigate to="/parts" replace />} />
          <Route path="/parts" element={<PartsPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/fitment" element={<FitmentPage />} />
          <Route path="/find-part" element={<FindPartPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/accessories" element={<AccessoriesPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/parts" replace />} />
        </Routes>
      </main>
      <Footer />
      <FeedbackTab />
      <VehicleSelectorModal />
      <CartDrawer />
      <DealerModal />
      <AccountModal />
      <InfoModals />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <VehicleProvider>
        <CartProvider>
          <UIProvider>
            <AppShell />
          </UIProvider>
        </CartProvider>
      </VehicleProvider>
    </BrowserRouter>
  );
}
