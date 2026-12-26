"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckIcon, HeartIcon } from "@/components/ui/icons";
import { isSoldOut, type ProductSummary } from "@/lib/product-utils";
import { toCartLine, useCart, useHydrated, useUi, useWishlist } from "@/lib/store";

export function WishlistButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const hydrated = useHydrated();
  const saved = useWishlist((s) => s.slugs.includes(slug)) && hydrated;
  const toggle = useWishlist((s) => s.toggle);
  const announce = useUi((s) => s.announce);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${name} to wishlist`}
      onClick={() => {
        toggle(slug);
        announce(saved ? `${name} removed from wishlist` : `${name} saved to wishlist`);
      }}
      className={`icon-btn bg-white/90 ${saved ? "text-sale" : "text-navy"} ${className}`}
    >
      <HeartIcon filled={saved} />
    </button>
  );
}

export function CardCartButton({ product }: { product: ProductSummary }) {
  const add = useCart((s) => s.add);
  const announce = useUi((s) => s.announce);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const base = "btn relative z-10 w-full !min-h-11 !px-3 text-sm";

  if (isSoldOut(product.variants)) {
    return (
      <button type="button" disabled className={base}>
        Sold out
      </button>
    );
  }

  if (product.variants.length > 1) {
    return (
      <Link href={`/product/${product.slug}`} className={`${base} btn-outline`}>
        Choose {product.optionName?.toLowerCase() ?? "option"}
        <span className="sr-only"> for {product.name}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`${base} ${added ? "btn-primary" : "btn-outline"}`}
      onClick={() => {
        const line = toCartLine(product, product.variants[0].sku);
        if (!line) return;
        add(line);
        announce(`${product.name} added to cart`);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1600);
      }}
    >
      {added ? (
        <>
          <CheckIcon width="18" height="18" /> Added
        </>
      ) : (
        <>
          Add to cart<span className="sr-only">: {product.name}</span>
        </>
      )}
    </button>
  );
}
