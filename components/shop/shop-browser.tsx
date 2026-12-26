"use client";

import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";
import { startTransition, useOptimistic, useState } from "react";
import { BottleRing } from "@/components/brand/bottle-ring";
import { ProductGrid } from "@/components/product/product-card";
import { CloseIcon, FilterIcon } from "@/components/ui/icons";
import { rememberOpener } from "@/lib/focus";
import type { ProductSummary } from "@/lib/product-utils";
import { FilterPanel, type Facets } from "./filter-panel";
import { applyFilters, EMPTY_FILTERS, parseFilters, PRICE_BANDS, SORTS, toQuery, type Filters } from "./filters";

const Sheet = dynamic(() => import("@/components/ui/sheet").then((m) => m.Sheet), { ssr: false });

export function SortSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="sr-only sm:not-sr-only sm:text-slate">Sort by</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="min-h-11 rounded-full border border-[#8792ac] bg-white px-3 font-semibold">
        {SORTS.map((sort) => (
          <option key={sort.value} value={sort.value}>
            {sort.label}
          </option>
        ))}
      </select>
    </label>
  );
}

interface CatalogData {
  products: ProductSummary[];
  facets: Facets;
}

/** Reads the filters from the URL. */
export function ShopBrowser(props: CatalogData) {
  const pathname = usePathname();
  const params = useSearchParams();
  // The URL is the source of truth; the optimistic copy ticks boxes before the router catches up.
  const [filters, setFilters] = useOptimistic(parseFilters(params));

  const update = (next: Filters) => {
    const query = toQuery(next);
    startTransition(() => {
      setFilters(next);
      window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
    });
  };

  return <ShopView {...props} filters={filters} onChange={update} />;
}

/** The whole layout. Also the static placeholder, so nothing moves when the URL is read. */
export function ShopView({
  products,
  facets,
  filters = EMPTY_FILTERS,
  onChange: update = () => {},
}: CatalogData & { filters?: Filters; onChange?: (next: Filters) => void }) {
  const results = applyFilters(products, filters);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetUsed, setSheetUsed] = useState(false);
  const clear = () => update({ ...EMPTY_FILTERS, sort: filters.sort });

  const chips = [
    ...(["category", "concern", "brand"] as const).flatMap((key) =>
      filters[key].map((value) => ({
        label: facets[key].find((option) => option.value === value)?.label ?? value,
        remove: () => update({ ...filters, [key]: filters[key].filter((v) => v !== value) }),
      })),
    ),
    ...(filters.price
      ? [{ label: PRICE_BANDS.find((b) => b.value === filters.price)!.label, remove: () => update({ ...filters, price: "" }) }]
      : []),
    ...(filters.inStock ? [{ label: "In stock", remove: () => update({ ...filters, inStock: false }) }] : []),
  ];

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
      <aside aria-label="Filters" className="hidden lg:block">
        <FilterPanel idPrefix="side" facets={facets} filters={filters} onChange={update} />
      </aside>

      <div className="min-w-0">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            aria-haspopup="dialog"
            className="btn btn-outline !min-h-11 !px-4 text-sm lg:hidden"
            onClick={() => {
              rememberOpener();
              setSheetUsed(true);
              setSheetOpen(true);
            }}
          >
            <FilterIcon width="18" height="18" /> Filters{chips.length > 0 && ` (${chips.length})`}
          </button>
          <p className="hidden text-slate lg:block" role="status">
            {results.length} {results.length === 1 ? "product" : "products"}
          </p>
          <SortSelect value={filters.sort} onChange={(sort) => update({ ...filters, sort })} />
        </div>

        <p className="mb-3 text-sm text-slate lg:hidden" role="status">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>

        {chips.length > 0 && (
          <ul className="mb-5 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <li key={chip.label}>
                <button type="button" onClick={chip.remove} className="flex min-h-11 items-center gap-1.5 rounded-full bg-mist px-4 text-sm font-semibold hover:bg-line">
                  {chip.label}
                  <span className="sr-only">, remove filter</span>
                  <CloseIcon width="16" height="16" />
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={clear} className="text-link min-h-11 px-2 text-sm">
                Clear all
              </button>
            </li>
          </ul>
        )}

        {results.length > 0 ? (
          <ProductGrid products={results} eagerCount={2} />
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-white px-6 py-14 text-center">
            <BottleRing className="size-32 text-silver" />
            <h2 className="display text-3xl">Nothing matches those filters</h2>
            <p className="max-w-sm text-slate">Try fewer filters or a different price range. You can also ask us and we will look for it.</p>
            <button type="button" className="btn btn-primary" onClick={clear}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      {sheetUsed && (
        <Sheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          title="Filters"
          side="bottom"
          footer={
            <div className="flex gap-3">
              <button type="button" className="btn btn-outline flex-1" onClick={clear}>
                Clear
              </button>
              <button type="button" className="btn btn-primary flex-[2]" onClick={() => setSheetOpen(false)}>
                Show {results.length} {results.length === 1 ? "product" : "products"}
              </button>
            </div>
          }
        >
          <FilterPanel idPrefix="sheet" facets={facets} filters={filters} onChange={update} />
        </Sheet>
      )}
    </div>
  );
}
