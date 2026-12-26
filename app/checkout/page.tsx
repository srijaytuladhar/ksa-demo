import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/checkout-form";

export const metadata: Metadata = { title: "Checkout", description: "Guest checkout. Demo only." };

export default function CheckoutPage() {
  return (
    <div className="shell min-h-dvh pb-20 pt-8">
      <h1 className="display mb-6 text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
