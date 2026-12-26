"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductFrame } from "@/components/product/product-frame";
import { BagIcon, SwapIcon } from "@/components/ui/icons";
import { ROUTINE_CONCERNS, ROUTINE_STEPS, type RoutineConcern, type RoutineStepKey } from "@/lib/catalog/routines";
import { CONCERNS } from "@/lib/catalog/taxonomy";
import { defaultVariant, type ProductSummary } from "@/lib/product-utils";
import { formatPrice } from "@/lib/shop";
import { toCartLine, useCart, useUi } from "@/lib/store";

type Routines = Record<RoutineConcern, Record<RoutineStepKey, ProductSummary[]>>;

/** Reads the concern from the URL. */
export function RoutineBuilder({ routines }: { routines: Routines }) {
  const pathname = usePathname();
  const requested = useSearchParams().get("concern");
  const concern = ROUTINE_CONCERNS.find((c) => c === requested) ?? ROUTINE_CONCERNS[0];
  return (
    <RoutineView
      routines={routines}
      concern={concern}
      onConcern={(slug) => window.history.replaceState(null, "", `${pathname}?concern=${slug}`)}
    />
  );
}

/** The whole builder. Also the static placeholder, so nothing moves when the URL is read. */
export function RoutineView({
  routines,
  concern = ROUTINE_CONCERNS[0],
  onConcern = () => {},
}: {
  routines: Routines;
  concern?: RoutineConcern;
  onConcern?: (slug: RoutineConcern) => void;
}) {
  const [swaps, setSwaps] = useState<Record<string, number>>({});
  const add = useCart((s) => s.add);
  const openPanel = useUi((s) => s.open);
  const announce = useUi((s) => s.announce);

  const steps = ROUTINE_STEPS.map((step) => {
    const options = routines[concern][step.key];
    const index = (swaps[`${concern}-${step.key}`] ?? 0) % Math.max(options.length, 1);
    return { step, options, index, product: options[index] };
  });
  const chosen = steps.flatMap(({ product }) => (product ? [product] : []));
  const total = chosen.reduce((sum, p) => sum + defaultVariant(p.variants).price, 0);
  const before = chosen.reduce((sum, p) => {
    const v = defaultVariant(p.variants);
    return sum + (v.compareAtPrice ?? v.price);
  }, 0);

  const addAll = () => {
    for (const product of chosen) {
      const line = toCartLine(product, defaultVariant(product.variants).sku);
      if (line) add(line);
    }
    announce(`${chosen.length} routine products added to cart`);
    openPanel("cart");
  };

  return (
    <>
      <fieldset>
        <legend className="mb-2 font-semibold">What are you working on?</legend>
        <div className="grid grid-cols-3 gap-2 sm:flex">
          {ROUTINE_CONCERNS.map((slug) => (
            <label key={slug} className="flex min-h-12 cursor-pointer items-center justify-center rounded-full border border-[#8792ac] bg-white px-3 text-sm font-semibold has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue sm:px-6 sm:text-base">
              <input
                type="radio"
                name="concern"
                className="sr-only"
                checked={slug === concern}
                onChange={() => onConcern(slug)}
              />
              {CONCERNS.find((c) => c.slug === slug)!.name}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem]">
        <ol className="relative">
          {/* the wave that ties the steps together */}
          <span aria-hidden="true" className="absolute bottom-6 left-[1.0625rem] top-6 w-px bg-wave" />
          {steps.map(({ step, options, index, product }, position) => (
            <li key={step.key} className="relative flex gap-3 pb-5 sm:gap-4">
              <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-wave bg-porcelain text-sm font-bold tabular-nums">
                {position + 1}
              </span>
              <div className="min-w-0 flex-1 rounded-2xl bg-white p-3 sm:p-4">
                <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="display text-2xl">{step.name}</span>
                  <span className="text-sm text-slate">{step.note}</span>
                </p>
                {product ? (
                  <div className="mt-2 flex gap-3">
                    <Link href={`/product/${product.slug}`} className="w-20 shrink-0 self-start sm:w-24" tabIndex={-1} aria-hidden="true">
                      <ProductFrame key={product.slug} image={product.image} alt="" sizes="96px" className="anim-rise" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="eyebrow !text-[0.625rem] text-slate">{product.brandName}</p>
                      <Link href={`/product/${product.slug}`} className="flex min-h-11 items-center text-[0.9375rem] font-medium leading-snug hover:underline">
                        <span className="line-clamp-2">{product.name}</span>
                      </Link>
                      <p className="mt-1 text-sm">
                        <span className="font-bold tabular-nums">{formatPrice(defaultVariant(product.variants).price)}</span>
                        <span className="ml-2 text-slate">{defaultVariant(product.variants).label}</span>
                      </p>
                      {options.length > 1 && (
                        <button
                          type="button"
                          className="text-link mt-0.5 inline-flex min-h-11 items-center gap-1.5 text-sm"
                          onClick={() => {
                            setSwaps({ ...swaps, [`${concern}-${step.key}`]: index + 1 });
                            const next = options[(index + 1) % options.length];
                            announce(`${step.name}: now ${next.brandName} ${next.name}`);
                          }}
                        >
                          <SwapIcon width="18" height="18" /> Swap
                          <span className="font-normal text-slate">
                            {index + 1} of {options.length}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-slate">Nothing in stock for this step right now.</p>
                )}
              </div>
            </li>
          ))}
        </ol>

        <aside aria-label="Routine total" className="h-fit rounded-3xl bg-white p-5 lg:sticky lg:top-24">
          <p className="text-slate">{chosen.length} products</p>
          <p className="text-3xl font-bold tabular-nums">{formatPrice(total)}</p>
          {before > total && <p className="font-semibold text-sale">You save {formatPrice(before - total)}</p>}
          <button type="button" className="btn btn-primary mt-4 w-full" onClick={addAll} disabled={!chosen.length}>
            <BagIcon width="20" height="20" /> Add all to cart
          </button>
          <p className="mt-4 text-sm leading-relaxed text-slate">
            A starting point from our catalogue, not medical advice. Check ingredients, patch test new products, and ask a
            dermatologist about ongoing skin problems.
          </p>
        </aside>
      </div>
    </>
  );
}
