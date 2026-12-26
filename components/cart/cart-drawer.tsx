"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Sheet } from "@/components/ui/sheet";
import { useCatalogIndex } from "@/lib/catalog-index";
import { useCart } from "@/lib/store";
import { CartLines, EmptyCart, Totals, ZonePicker } from "./cart-lines";

/** Keeps saved cart lines in step with current prices and stock. */
export function useCartSync() {
  const reconcile = useCart((s) => s.reconcile);
  const { entries } = useCatalogIndex();
  useEffect(() => {
    if (entries) reconcile(entries);
  }, [entries, reconcile]);
}

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.quantity, 0));
  useCartSync();

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => !next && onClose()}
      title={count ? `Your cart (${count})` : "Your cart"}
      side="right"
      footer={
        count > 0 && (
          <div className="space-y-3">
            <ZonePicker name="drawer-zone" />
            <Totals />
            <Link href="/checkout" onClick={onClose} className="btn btn-primary w-full">
              Checkout
            </Link>
            <Link href="/cart" onClick={onClose} className="btn w-full !min-h-11 text-sm underline underline-offset-4">
              View full cart
            </Link>
          </div>
        )
      }
    >
      {count > 0 ? <CartLines onNavigate={onClose} /> : <EmptyCart onNavigate={onClose} />}
    </Sheet>
  );
}
