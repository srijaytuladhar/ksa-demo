"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart, useUi, useWishlist } from "@/lib/store";

// Drawers and search are downloaded the first time they are opened.
const CartDrawer = dynamic(() => import("@/components/cart/cart-drawer"), { ssr: false });
const SearchOverlay = dynamic(() => import("@/components/search/search-overlay"), { ssr: false });
const MobileMenu = dynamic(() => import("@/components/site/mobile-menu"), { ssr: false });

export function ClientShell() {
  const panel = useUi((s) => s.panel);
  const open = useUi((s) => s.open);
  const announcement = useUi((s) => s.announcement);
  const pathname = usePathname();
  const [opened, setOpened] = useState<Record<string, boolean>>({});

  if (panel && !opened[panel]) setOpened({ ...opened, [panel]: true });

  useEffect(() => {
    useWishlist.persist.rehydrate();
    useCart.persist.rehydrate();
  }, []);

  // A navigation closes whatever was open.
  useEffect(() => open(null), [pathname, open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest("input, textarea, select, [contenteditable]");
      if ((event.key === "/" && !typing) || (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey))) {
        event.preventDefault();
        open("search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => open(null);

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
      {opened.cart && <CartDrawer open={panel === "cart"} onClose={close} />}
      {opened.search && <SearchOverlay open={panel === "search"} onClose={close} />}
      {opened.menu && <MobileMenu open={panel === "menu"} onClose={close} />}
    </>
  );
}
