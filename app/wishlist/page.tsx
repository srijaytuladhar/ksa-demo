import type { Metadata } from "next";
import { WishlistView } from "@/components/product/wishlist-view";

export const metadata: Metadata = { title: "Wishlist", description: "Products you have saved on this device." };

export default function WishlistPage() {
  return (
    <div className="shell min-h-dvh pb-20 pt-8">
      <h1 className="display mb-6 text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">Wishlist</h1>
      <WishlistView />
    </div>
  );
}
