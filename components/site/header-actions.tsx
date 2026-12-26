"use client";

import Link from "next/link";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon } from "@/components/ui/icons";
import { useCart, useHydrated, useUi, useWishlist } from "@/lib/store";

function Badge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span
      // Re-keying replays the bump each time the number changes.
      key={count}
      aria-hidden="true"
      className="anim-bump absolute right-0.5 top-0.5 flex h-[1.125rem] min-w-[1.125rem] items-center justify-center rounded-full bg-blue px-1 text-[0.6875rem] font-bold text-white"
    >
      {count}
    </span>
  );
}

export function MenuButton() {
  const open = useUi((s) => s.open);
  return (
    <button type="button" className="icon-btn -ml-2 lg:hidden" aria-label="Open menu" aria-haspopup="dialog" onClick={() => open("menu")}>
      <MenuIcon />
    </button>
  );
}

export function HeaderActions() {
  const open = useUi((s) => s.open);
  const hydrated = useHydrated();
  const cartCount = useCart((s) => s.lines.reduce((total, line) => total + line.quantity, 0));
  const saved = useWishlist((s) => s.slugs.length);

  return (
    <div className="-mr-2 flex items-center">
      <button type="button" className="icon-btn" aria-label="Search products" aria-haspopup="dialog" onClick={() => open("search")}>
        <SearchIcon />
      </button>
      <Link href="/wishlist" className="icon-btn relative !hidden min-[24.5rem]:!inline-flex" aria-label={`Wishlist, ${hydrated ? saved : 0} saved`}>
        <HeartIcon />
        <Badge count={hydrated ? saved : 0} />
      </Link>
      <button type="button" className="icon-btn relative" aria-label={`Cart, ${hydrated ? cartCount : 0} items`} aria-haspopup="dialog" onClick={() => open("cart")}>
        <BagIcon />
        <Badge count={hydrated ? cartCount : 0} />
      </button>
    </div>
  );
}
