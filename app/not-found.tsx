import type { Metadata } from "next";
import Link from "next/link";
import { BottleRing } from "@/components/brand/bottle-ring";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex flex-col items-center py-16 text-center">
      <span className="relative flex size-56 items-center justify-center">
        <BottleRing className="anim-turn absolute inset-0 text-silver" />
        <span className="display text-6xl">404</span>
      </span>
      <h1 className="display mt-6 text-4xl">This shelf is empty</h1>
      <p className="mt-2 max-w-sm text-slate">The page may have moved, or the link is out of date.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-primary">
          Browse the shop
        </Link>
        <Link href="/" className="btn btn-outline">
          Go home
        </Link>
      </div>
    </div>
  );
}
