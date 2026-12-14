import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, FulfilmentOption } from '../types';
import { calculateCartSummary, CartSummary } from '../utils/whatsapp';

const CART_STORAGE_KEY = 'kriss_auto_cart_v1';
const SAVED_STORAGE_KEY = 'kriss_auto_saved_products_v1';

interface StoredCartState {
  items: CartItem[];
  fulfilment: FulfilmentOption;
  promoCode: string;
}

interface CartContextValue {
  items: CartItem[];
  fulfilment: FulfilmentOption;
  promoCode: string;
  summary: CartSummary;
  savedProductIds: string[];
  addToCart: (productId: string, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  setFulfilment: (option: FulfilmentOption) => void;
  setPromoCode: (code: string) => void;
  toggleSavedProduct: (productId: string) => boolean;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readStoredCart(): StoredCartState {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return { items: [], fulfilment: 'counter-pickup', promoCode: '' };
    }
    const parsed = JSON.parse(raw) as Partial<StoredCartState>;
    return {
      items: Array.isArray(parsed.items)
        ? parsed.items.filter(
            (i) => i && typeof i.productId === 'string' && typeof i.quantity === 'number' && i.quantity > 0
          )
        : [],
      fulfilment: parsed.fulfilment ?? 'counter-pickup',
      promoCode: typeof parsed.promoCode === 'string' ? parsed.promoCode : '',
    };
  } catch {
    return { items: [], fulfilment: 'counter-pickup', promoCode: '' };
  }
}

function readSavedProducts(): string[] {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredCartState>(() => readStoredCart());
  const [savedProductIds, setSavedProductIds] = useState<string[]>(() => readSavedProducts());

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedProductIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedProductIds]);

  const summary = useMemo(
    () => calculateCartSummary(state.items, PRODUCTS, state.promoCode),
    [state.items, state.promoCode]
  );

  const addToCart = (productId: string, quantity = 1) => {
    if (quantity <= 0) return;
    setState((prev) => {
      const existing = prev.items.find((item) => item.productId === productId);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
              : item
          ),
        };
      }
      return {
        ...prev,
        items: [...prev.items, { productId, quantity: Math.min(99, quantity) }],
      };
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setState((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          items: prev.items.filter((item) => item.productId !== productId),
        };
      }
      return {
        ...prev,
        items: prev.items.map((item) =>
          item.productId === productId ? { ...item, quantity: Math.min(99, quantity) } : item
        ),
      };
    });
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.productId !== productId),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, items: [], promoCode: '' }));
  };

  const setFulfilment = (fulfilment: FulfilmentOption) => {
    setState((prev) => ({ ...prev, fulfilment }));
  };

  const setPromoCode = (promoCode: string) => {
    setState((prev) => ({ ...prev, promoCode }));
  };

  const toggleSavedProduct = (productId: string): boolean => {
    let isNowSaved = false;
    setSavedProductIds((prev) => {
      if (prev.includes(productId)) {
        isNowSaved = false;
        return prev.filter((id) => id !== productId);
      }
      isNowSaved = true;
      return [...prev, productId];
    });
    return isNowSaved;
  };

  return (
    <CartContext.Provider
      value={{
        items: state.items,
        fulfilment: state.fulfilment,
        promoCode: state.promoCode,
        summary,
        savedProductIds,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        setFulfilment,
        setPromoCode,
        toggleSavedProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
