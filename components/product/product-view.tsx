"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { QuantityStepper } from "@/components/cart/cart-lines";
import { BagIcon, ChatIcon } from "@/components/ui/icons";
import type { Product } from "@/lib/catalog/types";
import { defaultVariant, toSummary } from "@/lib/product-utils";
import { formatPrice, whatsappLink } from "@/lib/shop";
import { toCartLine, useCart, useUi } from "@/lib/store";
import { WishlistButton } from "./card-actions";
import { Price } from "./price";
import { ProductFrame } from "./product-frame";

export function ProductView({ product, children }: { product: Product; children: ReactNode }) {
  const [sku, setSku] = useState(() => defaultVariant(product.variants).sku);
  const [quantity, setQuantity] = useState(1);
  const [slide, setSlide] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const buyRow = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const openPanel = useUi((s) => s.open);
  const announce = useUi((s) => s.announce);

  const variant = product.variants.find((v) => v.sku === sku)!;
  const images = variant.images;
  const soldOut = variant.stockStatus === "out_of_stock";
  // Nothing to add when sold out, so the sticky bar stays out of the way.
  const barVisible = showBar && !soldOut;
  const fullName = `${product.brandName} ${product.name}${variant.label ? ` (${variant.label})` : ""}`;

  // The mobile bar shows once the main button has scrolled out of view.
  useEffect(() => {
    const row = buyRow.current;
    if (!row) return;
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting));
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const goTo = (index: number) => {
    const el = track.current;
    el?.scrollTo({ left: el.clientWidth * index, behavior: "smooth" });
    setSlide(index);
  };

  const choose = (next: string) => {
    setSku(next);
    setSlide(0);
    track.current?.scrollTo({ left: 0 });
  };

  const addToCart = () => {
    const line = toCartLine(toSummary(product), sku, images[0]);
    if (!line) return;
    add(line, quantity);
    announce(`${product.name} added to cart`);
    openPanel("cart");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
      {/* gallery */}
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <ul
          ref={track}
          aria-label="Product photos"
          tabIndex={images.length > 1 ? 0 : undefined}
          onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar mx-auto flex max-w-xl snap-x snap-mandatory overflow-x-auto rounded-2xl"
        >
          {images.map((image, index) => (
            <li key={image.src} className="w-full shrink-0 snap-center">
              <ProductFrame
                image={image}
                alt={`${fullName}, photo ${index + 1} of ${images.length}`}
                sizes="(min-width: 80rem) 600px, (min-width: 64rem) 50vw, (min-width: 40rem) 576px, 100vw"
                eager={index === 0}
              />
            </li>
          ))}
        </ul>
        {images.length > 1 && (
          <ul className="mt-3 flex justify-center gap-2">
            {images.map((image, index) => (
              <li key={image.src}>
                <button
                  type="button"
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={slide === index}
                  onClick={() => goTo(index)}
                  className={`block w-16 rounded-2xl p-0.5 ring-2 transition-shadow ${slide === index ? "ring-navy" : "ring-transparent"}`}
                >
                  <ProductFrame image={image} alt="" sizes="64px" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* details and buying */}
      <div className="min-w-0 space-y-5">
        <div>
          <Link href={`/shop?brand=${product.brandSlug}`} className="eyebrow inline-flex min-h-11 min-w-11 items-center text-blue hover:underline">
            {product.brandName}
          </Link>
          <div className="flex items-start gap-2">
            <h1 className="display min-w-0 flex-1 text-[clamp(1.875rem,1.4rem+2vw,2.75rem)] !leading-[1.08]">{product.name}</h1>
            <WishlistButton slug={product.slug} name={product.name} className="border border-line" />
          </div>
          {variant.label && <p className="mt-1 text-slate">{variant.label}</p>}
        </div>

        <Price price={variant.price} compareAtPrice={variant.compareAtPrice} size="lg" showSaving />

        <p className={`flex items-center gap-2 font-semibold ${soldOut ? "text-sale" : "text-positive"}`}>
          <span aria-hidden="true" className="size-2.5 rounded-full bg-current" />
          {soldOut ? "Out of stock" : "In stock"}
        </p>

        <p className="leading-relaxed text-slate">{product.description}</p>

        {product.variants.length > 1 && (
          <fieldset>
            <legend className="mb-2 font-semibold">
              {product.optionName}: <span className="font-normal">{variant.label}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((option) => (
                <label
                  key={option.sku}
                  className={`flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-semibold has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue ${
                    option.stockStatus === "out_of_stock" ? "border-dashed border-[#8792ac] text-slate" : "border-[#8792ac] bg-white"
                  }`}
                >
                  <input type="radio" name="variant" className="sr-only" checked={option.sku === sku} onChange={() => choose(option.sku)} />
                  {option.label}
                  {option.stockStatus === "out_of_stock" && <span className="ml-1.5 font-normal">· sold out</span>}
                </label>
              ))}
            </div>
            {variant.note && <p className="mt-2 text-sm text-slate">{variant.note}</p>}
          </fieldset>
        )}

        <div ref={buyRow} className="flex flex-wrap items-center gap-3">
          {!soldOut && <QuantityStepper value={quantity} onChange={setQuantity} label="Quantity" />}
          <button type="button" className="btn btn-primary min-w-48 flex-1" disabled={soldOut} onClick={addToCart}>
            {soldOut ? "Out of stock" : (<><BagIcon width="20" height="20" /> Add to cart</>)}
          </button>
        </div>

        <a
          href={whatsappLink(
            soldOut ? `Hello KSA, when will ${fullName} be back in stock?` : `Hello KSA, I have a question about ${fullName}.`,
          )}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline w-full"
        >
          <ChatIcon width="20" height="20" /> {soldOut ? "Ask on WhatsApp when it is back" : "Ask on WhatsApp"}
        </a>

        {children}
      </div>

      {/* sticky mobile bar */}
      <div
        inert={!barVisible}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(15_24_56/0.1)] transition-transform duration-300 lg:hidden ${barVisible ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{product.name}</p>
            <p className="font-bold tabular-nums">
              {formatPrice(variant.price)}
              {variant.label && <span className="ml-2 text-sm font-normal text-slate">{variant.label}</span>}
            </p>
          </div>
          <button type="button" className="btn btn-primary shrink-0" disabled={soldOut} onClick={addToCart}>
            {soldOut ? "Sold out" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
