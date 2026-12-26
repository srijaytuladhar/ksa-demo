"use client";

import Link from "next/link";
import { ChatIcon, InstagramIcon, TikTokIcon } from "@/components/ui/icons";
import { Sheet } from "@/components/ui/sheet";
import { CATEGORIES, CONCERNS } from "@/lib/catalog/taxonomy";
import { SHOP, whatsappLink } from "@/lib/shop";

const row = "flex min-h-12 items-center border-b border-line font-medium";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const link = (href: string, label: string, className = row) => (
    <li key={href}>
      <Link href={href} onClick={onClose} className={className}>
        {label}
      </Link>
    </li>
  );

  return (
    <Sheet open={open} onOpenChange={(next) => !next && onClose()} title="Menu" side="left">
      <nav aria-label="Mobile">
        <ul>
          {link("/shop", "Shop all", `${row} display !text-2xl`)}
          {link("/routine", "Routine builder", `${row} display !text-2xl`)}
        </ul>
        <p className="eyebrow mt-6 text-slate">Concerns</p>
        <ul className="grid grid-cols-2 gap-x-4">{CONCERNS.map((c) => link(`/concern/${c.slug}`, c.name))}</ul>
        <p className="eyebrow mt-6 text-slate">Categories</p>
        <ul className="grid grid-cols-2 gap-x-4">{CATEGORIES.map((c) => link(`/category/${c.slug}`, c.name))}</ul>
        <p className="eyebrow mt-6 text-slate">KSA</p>
        <ul className="grid grid-cols-2 gap-x-4">
          {link("/wishlist", "Wishlist")}
          {link("/about", "About us")}
          {link("/delivery", "Delivery")}
          {link("/contact", "Contact")}
          {link("/privacy", "Privacy")}
        </ul>
      </nav>
      <div className="mt-6 flex gap-2">
        {[
          { href: SHOP.instagram, label: "Instagram", Icon: InstagramIcon },
          { href: SHOP.tiktok, label: "TikTok", Icon: TikTokIcon },
          { href: whatsappLink("Hello KSA, I have a question."), label: "WhatsApp", Icon: ChatIcon },
        ].map(({ href, label, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="icon-btn border border-line bg-white" aria-label={label}>
            <Icon />
          </a>
        ))}
      </div>
    </Sheet>
  );
}
