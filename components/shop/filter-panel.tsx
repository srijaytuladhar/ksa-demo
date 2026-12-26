"use client";

import type { ReactNode } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { PRICE_BANDS, type Filters } from "./filters";

export interface FacetOption {
  value: string;
  label: string;
}

/** An empty list hides that filter, e.g. category on a category page. */
export interface Facets {
  category: FacetOption[];
  concern: FacetOption[];
  brand: FacetOption[];
}

const check = "size-5 shrink-0 accent-[#1b2858]";
const row = "flex min-h-11 cursor-pointer items-center gap-3 text-[0.9375rem]";

function Group({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  return (
    <details open={open} className="group border-b border-line">
      <summary className="flex min-h-12 list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronIcon className="text-blue transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-3">{children}</div>
    </details>
  );
}

export function FilterPanel({
  idPrefix,
  facets,
  filters,
  onChange,
}: {
  idPrefix: string;
  facets: Facets;
  filters: Filters;
  onChange: (next: Filters) => void;
}) {
  const toggle = (key: keyof Facets, value: string) =>
    onChange({
      ...filters,
      [key]: filters[key].includes(value) ? filters[key].filter((v) => v !== value) : [...filters[key], value],
    });

  const group = (key: keyof Facets, title: string) =>
    facets[key].length > 0 && (
      <Group title={title} open={key !== "brand" || filters.brand.length > 0}>
        {facets[key].map((option) => (
          <label key={option.value} className={row}>
            <input type="checkbox" className={check} checked={filters[key].includes(option.value)} onChange={() => toggle(key, option.value)} />
            {option.label}
          </label>
        ))}
      </Group>
    );

  return (
    <div>
      <label className={`${row} border-b border-line pb-1 font-semibold`}>
        <input type="checkbox" className={check} checked={filters.inStock} onChange={() => onChange({ ...filters, inStock: !filters.inStock })} />
        In stock only
      </label>
      {group("category", "Category")}
      {group("concern", "Concern")}
      <Group title="Price" open>
        {[{ value: "", label: "Any price" }, ...PRICE_BANDS].map((band) => (
          <label key={band.value || "any"} className={row}>
            <input type="radio" name={`${idPrefix}-price`} className={check} checked={filters.price === band.value} onChange={() => onChange({ ...filters, price: band.value })} />
            {band.label}
          </label>
        ))}
      </Group>
      {group("brand", "Brand")}
    </div>
  );
}
