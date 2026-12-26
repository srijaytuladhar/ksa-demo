"use client";

import Link from "next/link";
import { BottleRing } from "@/components/brand/bottle-ring";
import { ProductFrame } from "@/components/product/product-frame";
import { MinusIcon, PlusIcon } from "@/components/ui/icons";
import { DELIVERY, formatPrice, type DeliveryZone } from "@/lib/shop";
import { MAX_QUANTITY, useCart } from "@/lib/store";

export function QuantityStepper({
  value,
  onChange,
  label,
}: {
  value: number;
  onChange: (value: number) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full border border-line bg-white">
      <button type="button" className="icon-btn disabled:opacity-40" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <MinusIcon width="18" height="18" />
      </button>
      <span className="w-7 text-center font-semibold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className="icon-btn disabled:opacity-40" aria-label="Increase quantity" disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}>
        <PlusIcon width="18" height="18" />
      </button>
    </div>
  );
}

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);

  return (
    <ul className="divide-y divide-line">
      {lines.map((line) => (
        <li key={line.sku} className="flex gap-3 py-4 first:pt-0">
          <Link href={`/product/${line.slug}`} onClick={onNavigate} className="w-20 shrink-0 self-start sm:w-24" tabIndex={-1} aria-hidden="true">
            <ProductFrame image={line.image} alt="" sizes="96px" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="eyebrow !text-[0.625rem] text-slate">{line.brandName}</p>
            <Link href={`/product/${line.slug}`} onClick={onNavigate} className="flex min-h-11 items-center text-[0.9375rem] font-medium leading-snug hover:underline">
              <span className="line-clamp-2">{line.name}</span>
            </Link>
            {line.label && <p className="text-sm text-slate">{line.label}</p>}
            <p className="mt-1 font-bold tabular-nums">{formatPrice(line.price * line.quantity)}</p>
            <div className="mt-2 flex items-center justify-between gap-2">
              <QuantityStepper value={line.quantity} onChange={(q) => setQuantity(line.sku, q)} label={`Quantity of ${line.name}`} />
              <button type="button" className="min-h-11 px-2 text-sm font-semibold text-slate underline underline-offset-4 hover:text-sale" onClick={() => remove(line.sku)}>
                Remove<span className="sr-only"> {line.name}</span>
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function cartTotals(lines: { price: number; quantity: number; compareAtPrice?: number }[], zone: DeliveryZone) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  const saving = lines.reduce((sum, l) => sum + Math.max(0, (l.compareAtPrice ?? l.price) - l.price) * l.quantity, 0);
  const fee = lines.length ? DELIVERY[zone].fee : 0;
  return { subtotal, saving, fee, total: subtotal + fee };
}

export function ZonePicker({ name }: { name: string }) {
  const zone = useCart((s) => s.zone);
  const setZone = useCart((s) => s.setZone);

  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">Delivery area</legend>
      <div className="grid grid-cols-2 gap-2">
        {(Object.keys(DELIVERY) as DeliveryZone[]).map((key) => (
          <label key={key} className="relative flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border border-line bg-white px-3 py-1.5 text-sm has-[:checked]:border-navy has-[:checked]:bg-mist has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-blue">
            <input type="radio" name={name} value={key} checked={zone === key} onChange={() => setZone(key)} className="sr-only" />
            <span className="font-semibold">{key === "valley" ? "Inside valley" : "Outside valley"}</span>
            <span className="text-slate">{formatPrice(DELIVERY[key].fee)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Totals() {
  const lines = useCart((s) => s.lines);
  const zone = useCart((s) => s.zone);
  const { subtotal, saving, fee, total } = cartTotals(lines, zone);

  return (
    <dl className="space-y-1.5 text-[0.9375rem] tabular-nums">
      <div className="flex justify-between">
        <dt className="text-slate">Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-slate">Delivery</dt>
        <dd>{formatPrice(fee)}</dd>
      </div>
      {saving > 0 && (
        <div className="flex justify-between font-semibold text-sale">
          <dt>You save</dt>
          <dd>{formatPrice(saving)}</dd>
        </div>
      )}
      <div className="flex justify-between border-t border-line pt-2 text-lg font-bold">
        <dt>Total</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
    </dl>
  );
}

export function EmptyCart({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <BottleRing className="size-36 text-silver" />
      <p className="display text-3xl">Your cart is empty</p>
      <p className="max-w-64 text-slate">Find something your skin will like, then it will wait here.</p>
      <Link href="/shop" onClick={onNavigate} className="btn btn-primary">
        Browse the shop
      </Link>
    </div>
  );
}
