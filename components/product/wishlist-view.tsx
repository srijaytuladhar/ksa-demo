"use client";

import Link from "next/link";
import { BottleRing, Loader } from "@/components/brand/bottle-ring";
import { useCatalogIndex } from "@/lib/catalog-index";
import { useHydrated, useWishlist } from "@/lib/store";
import { ProductGrid } from "./product-card";

export function WishlistView() {
  const hydrated = useHydrated();
  const slugs = useWishlist((s) => s.slugs);
  const { entries, failed } = useCatalogIndex(hydrated && slugs.length > 0);

  if (!hydrated) return <Loader label="Opening your wishlist" />;

  if (!slugs.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <BottleRing className="size-36 text-silver" />
        <p className="display text-3xl">Nothing saved yet</p>
        <p className="max-w-72 text-slate">Tap the heart on any product to keep it here on this phone.</p>
        <Link href="/shop" className="btn btn-primary">
          Browse the shop
        </Link>
      </div>
    );
  }

  if (failed) return <p className="text-slate">Your saved products could not load. Check your connection and try again.</p>;
  if (!entries) return <Loader label="Opening your wishlist" />;

  const saved = slugs.flatMap((slug) => entries.find((e) => e.slug === slug) ?? []);
  return <ProductGrid products={saved} eagerCount={2} />;
}
