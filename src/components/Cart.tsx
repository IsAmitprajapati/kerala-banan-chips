"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { flavours } from "@/lib/site";

type Cart = {
  items: Record<string, number>;
  count: number;
  total: number;
  add: (id: string, qty?: number) => void;
  set: (id: string, qty: number) => void;
  bump: number; // increments on every add, used to trigger animations
};

const CartCtx = createContext<Cart | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [bump, setBump] = useState(0);

  const add = useCallback((id: string, qty = 1) => {
    setItems((s) => ({ ...s, [id]: (s[id] ?? 0) + qty }));
    setBump((b) => b + 1);
  }, []);
  const set = useCallback((id: string, qty: number) => {
    setItems((s) => ({ ...s, [id]: Math.max(0, qty) }));
  }, []);

  const value = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const f of flavours) {
      const q = items[f.id] ?? 0;
      count += q;
      total += q * f.price;
    }
    return { items, count, total, add, set, bump };
  }, [items, add, set, bump]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
