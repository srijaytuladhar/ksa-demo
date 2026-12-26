import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = { title: "Your cart", description: "Review your cart before checkout." };

export default function CartPage() {
  return (
    <div className="shell min-h-dvh pb-20 pt-8">
      <h1 className="display mb-6 text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">Your cart</h1>
      <CartView />
    </div>
  );
}
