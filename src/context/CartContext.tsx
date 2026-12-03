import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItemPayload } from '../lib/whatsapp';

interface CartContextValue {
  items: CartItemPayload[];
  totalItems: number;
  estimatedTotal: number;
  hasVariableKg: boolean;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItemPayload, 'quantity'>, quantity?: number) => void;
  updateQty: (id: string, delta: number) => void;
  updateExtra: (id: string, extraChoice: string) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'brasa_queretana_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItemPayload[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addItem = (incoming: Omit<CartItemPayload, 'quantity'>, quantity = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (i) => i.id === incoming.id && i.extraChoice === incoming.extraChoice
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { ...incoming, quantity }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const updateExtra = (id: string, extraChoice: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, extraChoice } : item))
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    let totalItems = 0;
    let estimatedTotal = 0;
    let hasVariableKg = false;

    for (const item of items) {
      totalItems += item.quantity;
      estimatedTotal += item.unitPrice * item.quantity;
      if (item.isPerKg) hasVariableKg = true;
    }

    return { totalItems, estimatedTotal, hasVariableKg };
  }, [items]);

  const value: CartContextValue = {
    items,
    ...summary,
    isDrawerOpen,
    openDrawer: () => setIsDrawerOpen(true),
    closeDrawer: () => setIsDrawerOpen(false),
    addItem,
    updateQty,
    updateExtra,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
