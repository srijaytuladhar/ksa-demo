"use client";

import Link from "next/link";
import { Loader } from "@/components/brand/bottle-ring";
import { useCart, useHydrated } from "@/lib/store";
import { useCartSync } from "./cart-drawer";
import { CartLines, EmptyCart, Totals, ZonePicker } from "./cart-lines";

export function CartView() {
  const hydrated = useHydrated();
  const count = useCart((s) => s.lines.length);
  useCartSync();

  if (!hydrated) return <Loader label="Opening your cart" />;
  if (!count) return <EmptyCart />;

  return (
    <div className="gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div>
        <CartLines />
      </div>
      <aside aria-label="Order summary" className="mt-6 h-fit space-y-4 rounded-3xl bg-white p-5 lg:sticky lg:top-24 lg:mt-0">
        <ZonePicker name="cart-zone" />
        <Totals />
        <Link href="/checkout" className="btn btn-primary w-full">
          Checkout
        </Link>
        <Link href="/shop" className="btn btn-outline w-full">
          Keep shopping
        </Link>
      </aside>
    </div>
  );
}
