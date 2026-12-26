"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { BottleRing, Loader } from "@/components/brand/bottle-ring";
import { CheckIcon } from "@/components/ui/icons";
import { DELIVERY, formatPrice, type DeliveryZone } from "@/lib/shop";
import { useCart, useHydrated, type CartLine } from "@/lib/store";
import { useCartSync } from "./cart-drawer";
import { cartTotals, Totals, ZonePicker } from "./cart-lines";

type Field = "name" | "phone" | "email" | "city" | "address";

const VALIDATORS: Record<Field, (value: string) => string> = {
  name: (v) => (v.length >= 2 ? "" : "Enter your full name."),
  phone: (v) =>
    /^(\+?977)?9[678]\d{8}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a Nepali mobile number, for example 98XXXXXXXX.",
  email: (v) => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Check the email address, or leave it empty."),
  city: (v) => (v.length >= 2 ? "" : "Enter your city or district."),
  address: (v) => (v.length >= 5 ? "" : "Enter a street, tole or landmark we can find."),
};

const FIELDS: { name: Field; label: string; type: string; autoComplete: string; inputMode?: "tel" | "email"; optional?: boolean; sample: string }[] = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", sample: "Sample Customer" },
  { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", inputMode: "tel", sample: "9800000000" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", inputMode: "email", optional: true, sample: "sample@example.com" },
  { name: "city", label: "City or district", type: "text", autoComplete: "address-level2", sample: "Kathmandu" },
  { name: "address", label: "Delivery address", type: "text", autoComplete: "street-address", sample: "Sample Street, Balaju" },
];

interface Summary {
  lines: CartLine[];
  zone: DeliveryZone;
  name: string;
}

export function CheckoutForm() {
  const hydrated = useHydrated();
  const lines = useCart((s) => s.lines);
  const zone = useCart((s) => s.zone);
  const clear = useCart((s) => s.clear);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [done, setDone] = useState<Summary | null>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  useCartSync();

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    confirmation.current?.focus();
  }, [done]);

  if (done) {
    const { total } = cartTotals(done.lines, done.zone);
    return (
      <div className="mx-auto max-w-xl text-center">
        <span className="relative mx-auto flex size-32 items-center justify-center">
          <BottleRing className="anim-ring absolute inset-0 text-silver" />
          <CheckIcon width="44" height="44" className="text-positive" />
        </span>
        <h2 ref={confirmation} tabIndex={-1} className="display mt-5 text-4xl outline-none">
          Demo complete
        </h2>
        <p className="mt-3 rounded-2xl border-2 border-sale bg-white p-4 text-lg font-semibold">
          No real order was placed. Nothing was sent, charged or saved.
        </p>
        <p className="mt-4 text-slate">
          Thanks, {done.name}. In the live shop, KSA would now confirm your order before sending it out.
        </p>
        <ul className="mt-6 divide-y divide-line rounded-2xl bg-white px-4 text-left">
          {done.lines.map((line) => (
            <li key={line.sku} className="flex justify-between gap-4 py-3">
              <span>
                {line.quantity} × {line.brandName} {line.name} {line.label}
              </span>
              <span className="shrink-0 font-semibold tabular-nums">{formatPrice(line.price * line.quantity)}</span>
            </li>
          ))}
          <li className="flex justify-between gap-4 py-3 font-bold">
            <span>Total with delivery, cash on delivery</span>
            <span className="shrink-0 tabular-nums">{formatPrice(total)}</span>
          </li>
        </ul>
        <p className="mt-3 text-sm text-slate">{DELIVERY[done.zone].time}.</p>
        <Link href="/shop" className="btn btn-primary mt-6">
          Back to the shop
        </Link>
      </div>
    );
  }

  if (!hydrated) return <Loader label="Opening checkout" />;

  if (!lines.length) {
    return (
      <div className="py-10 text-center">
        <p className="text-slate">Your cart is empty, so there is nothing to check out yet.</p>
        <Link href="/shop" className="btn btn-primary mt-4">
          Browse the shop
        </Link>
      </div>
    );
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (field: Field) => String(data.get(field) ?? "").trim();
    const next = Object.fromEntries(
      FIELDS.map((f) => [f.name, VALIDATORS[f.name](value(f.name))]).filter(([, message]) => message),
    );
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLInputElement).focus();
      return;
    }
    setDone({ lines, zone, name: value("name") });
    clear();
  };

  const recheck = (field: Field, value: string) => {
    if (errors[field]) setErrors({ ...errors, [field]: VALIDATORS[field](value.trim()) });
  };

  return (
    <form onSubmit={submit} noValidate className="gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="space-y-8">
        <section aria-labelledby="details-title" className="space-y-4">
          <h2 id="details-title" className="display text-3xl">
            Your details
          </h2>
          <p className="text-slate">Sample details are filled in and locked. This prototype does not take real information.</p>
          {FIELDS.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1 block font-semibold">
                {field.label}
                {field.optional && <span className="font-normal text-slate"> (optional)</span>}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                inputMode={field.inputMode}
                autoComplete="off"
                defaultValue={field.sample}
                readOnly
                required={!field.optional}
                aria-invalid={Boolean(errors[field.name])}
                aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                onChange={(e) => recheck(field.name, e.target.value)}
                className="field"
              />
              {errors[field.name] && (
                <p id={`${field.name}-error`} className="mt-1 text-sm font-semibold text-sale">
                  {errors[field.name]}
                </p>
              )}
            </div>
          ))}
          <div>
            <label htmlFor="note" className="mb-1 block font-semibold">
              Order note <span className="font-normal text-slate">(optional)</span>
            </label>
            <textarea id="note" name="note" rows={3} readOnly defaultValue="Sample order note" className="field" />
          </div>
        </section>

        <fieldset className="space-y-2">
          <legend className="display mb-3 text-3xl">Payment</legend>
          <label className="flex min-h-16 items-center gap-3 rounded-2xl border-2 border-navy bg-white px-4">
            <input type="radio" name="payment" value="cod" defaultChecked className="size-5 accent-[#1b2858]" />
            <span>
              <span className="block font-semibold">Cash on delivery</span>
              <span className="text-sm text-slate">Pay when your parcel arrives.</span>
            </span>
          </label>
          {["Digital wallets"].map((wallet) => (
            <label key={wallet} className="flex min-h-16 !cursor-not-allowed items-center gap-3 rounded-2xl border border-dashed border-[#8792ac] px-4 text-slate">
              <input type="radio" name="payment" disabled className="size-5" />
              <span>
                <span className="block font-semibold">{wallet}</span>
                <span className="text-sm">Coming soon</span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>

      <aside aria-label="Order summary" className="mt-8 h-fit space-y-4 rounded-3xl bg-white p-5 lg:sticky lg:top-24 lg:mt-0">
        <h2 className="display text-2xl">Your order</h2>
        <ul className="space-y-2 text-[0.9375rem]">
          {lines.map((line) => (
            <li key={line.sku} className="flex justify-between gap-3">
              <span className="text-slate">
                {line.quantity} × {line.name} {line.label}
              </span>
              <span className="shrink-0 tabular-nums">{formatPrice(line.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <ZonePicker name="checkout-zone" />
        <Totals />
        <button type="submit" className="btn btn-primary w-full">
          Place demo order
        </button>
        <p className="text-sm text-slate">This is a prototype. No order is placed and nothing is sent.</p>
      </aside>
    </form>
  );
}
