"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { rememberOpener } from "@/lib/focus";
import type { ProductSummary } from "@/lib/product-utils";
import type { DeliveryZone } from "@/lib/shop";

export interface CartLine {
  sku: string;
  slug: string;
  name: string;
  brandName: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  image: ProductSummary["image"];
  quantity: number;
}

export const MAX_QUANTITY = 10;

export function toCartLine(
  product: ProductSummary,
  sku: string,
  image = product.image,
): Omit<CartLine, "quantity"> | null {
  const variant = product.variants.find((v) => v.sku === sku);
  // Sold-out variants can never enter the cart.
  if (!variant || variant.stockStatus !== "in_stock") return null;
  return {
    sku,
    slug: product.slug,
    name: product.name,
    brandName: product.brandName,
    label: variant.label,
    price: variant.price,
    compareAtPrice: variant.compareAtPrice,
    image,
  };
}

interface CartState {
  lines: CartLine[];
  zone: DeliveryZone;
  add: (line: Omit<CartLine, "quantity">, quantity?: number) => void;
  setQuantity: (sku: string, quantity: number) => void;
  remove: (sku: string) => void;
  clear: () => void;
  setZone: (zone: DeliveryZone) => void;
  /** Refresh prices and drop anything that is no longer buyable. */
  reconcile: (catalog: ProductSummary[]) => void;
}

const clamp = (n: number) => Math.min(MAX_QUANTITY, Math.max(1, Math.round(n)));

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      zone: "valley",
      add: (line, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.sku === line.sku);
          return {
            lines: existing
              ? state.lines.map((l) =>
                  l.sku === line.sku ? { ...l, ...line, quantity: clamp(l.quantity + quantity) } : l,
                )
              : [...state.lines, { ...line, quantity: clamp(quantity) }],
          };
        }),
      setQuantity: (sku, quantity) =>
        set((state) => ({
          lines: state.lines.map((l) => (l.sku === sku ? { ...l, quantity: clamp(quantity) } : l)),
        })),
      remove: (sku) => set((state) => ({ lines: state.lines.filter((l) => l.sku !== sku) })),
      clear: () => set({ lines: [] }),
      setZone: (zone) => set({ zone }),
      reconcile: (catalog) =>
        set((state) => ({
          lines: state.lines.flatMap((line) => {
            const product = catalog.find((p) => p.slug === line.slug);
            const fresh = product && toCartLine(product, line.sku, line.image);
            return fresh ? [{ ...fresh, quantity: line.quantity }] : [];
          }),
        })),
    }),
    { name: "ksa-cart", version: 1, skipHydration: true },
  ),
);

interface WishlistState {
  slugs: string[];
  toggle: (slug: string) => void;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) =>
        set((state) => ({
          slugs: state.slugs.includes(slug)
            ? state.slugs.filter((s) => s !== slug)
            : [slug, ...state.slugs],
        })),
    }),
    { name: "ksa-wishlist", version: 1, skipHydration: true },
  ),
);

type Panel = "cart" | "search" | "menu" | null;

export const useUi = create<{ panel: Panel; open: (panel: Panel) => void; announcement: string; announce: (text: string) => void }>()(
  (set) => ({
    panel: null,
    open: (panel) => {
      if (panel) rememberOpener();
      set({ panel });
    },
    announcement: "",
    announce: (announcement) => set({ announcement }),
  }),
);

/** False on the server and first paint, true once saved cart and wishlist are loaded. */
export function useHydrated() {
  return useSyncExternalStore(
    (onChange) => useCart.persist.onFinishHydration(onChange),
    () => useCart.persist.hasHydrated(),
    () => false,
  );
}
