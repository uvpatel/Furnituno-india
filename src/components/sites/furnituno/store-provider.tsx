"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { BagItem, InquiryOrder, ProductItem } from "@/types/furnituno";

interface StoreContextValue {
  wishlist: string[];
  bag: BagItem[];
  orders: InquiryOrder[];
  bagOpen: boolean;
  promoOpen: boolean;
  setBagOpen: (open: boolean) => void;
  setPromoOpen: (open: boolean) => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  addToBag: (product: ProductItem, finish?: string, quantity?: number) => void;
  updateBagQty: (slug: string, finish: string, delta: number) => void;
  removeFromBag: (slug: string, finish: string) => void;
  clearBag: () => void;
  submitInquiryOrder: (details: Omit<InquiryOrder, "id" | "createdAt" | "items">) => InquiryOrder;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const KEYS = {
  wishlist: "furnituno_wishlist_v1",
  bag: "furnituno_bag_v1",
  orders: "furnituno_orders_v1",
  promoSeen: "furnituno_promo_dismissed_v1",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [orders, setOrders] = useState<InquiryOrder[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const hydrateId = window.setTimeout(() => {
      try {
        const w = localStorage.getItem(KEYS.wishlist);
        const b = localStorage.getItem(KEYS.bag);
        const o = localStorage.getItem(KEYS.orders);
        if (w) setWishlist(JSON.parse(w));
        if (b) setBag(JSON.parse(b));
        if (o) setOrders(JSON.parse(o));
      } catch {
        // ignore storage unavailability
      }
      setHydrated(true);
    }, 0);

    let promoTimer: number | undefined;
    try {
      const dismissed = sessionStorage.getItem(KEYS.promoSeen);
      if (!dismissed) {
        promoTimer = window.setTimeout(() => {
          setPromoOpen(true);
        }, 5000);
      }
    } catch {
      // ignore storage unavailability
    }

    return () => {
      window.clearTimeout(hydrateId);
      if (promoTimer) window.clearTimeout(promoTimer);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.bag, JSON.stringify(bag));
    } catch {}
  }, [bag, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders, hydrated]);

  const handleSetPromoOpen = useCallback((open: boolean) => {
    setPromoOpen(open);
    if (!open) {
      try {
        sessionStorage.setItem(KEYS.promoSeen, "1");
      } catch {}
    }
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }, []);

  const isWishlisted = useCallback((slug: string) => wishlist.includes(slug), [wishlist]);

  const addToBag = useCallback((product: ProductItem, finish = "Custom Studio Finish", quantity = 1) => {
    setBag((prev) => {
      const idx = prev.findIndex((i) => i.slug === product.slug && i.finish === finish);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          category: product.category,
          finish,
          image: product.studioImage,
          quantity,
        },
      ];
    });
    setBagOpen(true);
  }, []);

  const updateBagQty = useCallback((slug: string, finish: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.slug === slug && item.finish === finish
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((slug: string, finish: string) => {
    setBag((prev) => prev.filter((i) => !(i.slug === slug && i.finish === finish)));
  }, []);

  const clearBag = useCallback(() => setBag([]), []);

  const submitInquiryOrder = useCallback(
    (details: Omit<InquiryOrder, "id" | "createdAt" | "items">) => {
      const order: InquiryOrder = {
        ...details,
        id: `FRN-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        items: bag,
      };
      setOrders((prev) => [order, ...prev]);
      setBag([]);
      return order;
    },
    [bag]
  );

  return (
    <StoreContext.Provider
      value={{
        wishlist,
        bag,
        orders,
        bagOpen,
        promoOpen,
        setBagOpen,
        setPromoOpen: handleSetPromoOpen,
        toggleWishlist,
        isWishlisted,
        addToBag,
        updateBagQty,
        removeFromBag,
        clearBag,
        submitInquiryOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
