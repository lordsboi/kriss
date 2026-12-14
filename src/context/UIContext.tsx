import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ToastMessage } from '../types';

const RECENT_SEARCH_KEY = 'kriss_auto_recent_searches_v1';

interface UIContextValue {
  vehicleModalOpen: boolean;
  setVehicleModalOpen: (open: boolean) => void;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  dealerModalOpen: boolean;
  setDealerModalOpen: (open: boolean) => void;
  accountModalOpen: boolean;
  setAccountModalOpen: (open: boolean) => void;
  feedbackModalOpen: boolean;
  setFeedbackModalOpen: (open: boolean) => void;
  offerModalOpen: boolean;
  setOfferModalOpen: (open: boolean) => void;
  rewardsModalOpen: boolean;
  setRewardsModalOpen: (open: boolean) => void;
  quickViewProductId: string | null;
  setQuickViewProductId: (id: string | null) => void;
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

function readRecentSearches(): string[] {
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCH_KEY);
    if (!raw) return ['Brake Pads', 'F-150 Oil Filter', 'Brainbox ECU'];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === 'string').slice(0, 6) : [];
  } catch {
    return ['Brake Pads', 'F-150 Oil Filter', 'Brainbox ECU'];
  }
}

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [vehicleModalOpen, setVehicleModalOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [dealerModalOpen, setDealerModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [rewardsModalOpen, setRewardsModalOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => readRecentSearches());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(recentSearches));
    } catch {
      // Ignore
    }
  }, [recentSearches]);

  const addRecentSearch = useCallback((term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== cleaned.toLowerCase());
      return [cleaned, ...filtered].slice(0, 6);
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  return (
    <UIContext.Provider
      value={{
        vehicleModalOpen,
        setVehicleModalOpen,
        cartDrawerOpen,
        setCartDrawerOpen,
        dealerModalOpen,
        setDealerModalOpen,
        accountModalOpen,
        setAccountModalOpen,
        feedbackModalOpen,
        setFeedbackModalOpen,
        offerModalOpen,
        setOfferModalOpen,
        rewardsModalOpen,
        setRewardsModalOpen,
        quickViewProductId,
        setQuickViewProductId,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error('useUI must be used inside UIProvider');
  }
  return ctx;
}
