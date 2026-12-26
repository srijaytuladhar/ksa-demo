"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Loader } from "@/components/brand/bottle-ring";
import { ProductFrame } from "@/components/product/product-frame";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import { useCatalogIndex, type SearchEntry } from "@/lib/catalog-index";
import { returnFocus } from "@/lib/focus";
import { defaultVariant, isSoldOut } from "@/lib/product-utils";
import { formatPrice } from "@/lib/shop";

const SUGGESTIONS = ["Sunscreen", "Rice", "Centella", "Pigmentation", "La Roche-Posay", "Eye cream"];

const normalise = (value: string) =>
  value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f'’.]/g, "").replace(/-/g, " ");

function search(entries: SearchEntry[], query: string) {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  return entries
    .map((entry) => {
      const haystack = normalise(entry.keywords);
      const name = normalise(`${entry.brandName} ${entry.name}`);
      if (!terms.every((t) => haystack.includes(t))) return null;
      const score = terms.filter((t) => name.includes(t)).length * 2 - Number(isSoldOut(entry.variants));
      return { entry, score };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.entry);
}

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const { entries, failed } = useCatalogIndex();
  const results = entries && deferred.trim() ? search(entries, deferred) : [];

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay fixed inset-0 z-50 bg-deep/55" />
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={returnFocus}
          className="fade-panel fixed inset-x-0 top-0 z-50 mx-auto flex max-h-dvh w-full max-w-2xl flex-col bg-porcelain shadow-2xl sm:top-6 sm:max-h-[85dvh] sm:rounded-3xl"
        >
          <Dialog.Title className="sr-only">Search products</Dialog.Title>
          <div className="flex items-center gap-2 border-b border-line p-3">
            <SearchIcon className="ml-2 shrink-0 text-slate" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Product, brand or concern"
              aria-label="Search by product, brand, category or concern"
              className="min-h-12 min-w-0 flex-1 bg-transparent px-1 text-lg outline-offset-0 placeholder:text-slate"
              enterKeyHint="search"
              autoComplete="off"
            />
            <Dialog.Close className="icon-btn" aria-label="Close search">
              <CloseIcon />
            </Dialog.Close>
          </div>

          <div className="min-h-0 overflow-y-auto overscroll-contain p-3">
            <p className="sr-only" role="status">
              {deferred.trim() && entries ? `${results.length} results` : ""}
            </p>
            {!deferred.trim() && (
              <div className="px-2 py-3">
                <p className="eyebrow mb-3 text-slate">Try</p>
                <ul className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((term) => (
                    <li key={term}>
                      <button type="button" className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-navy" onClick={() => setQuery(term)}>
                        {term}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {deferred.trim() && !entries && !failed && <Loader label="Loading products" />}
            {failed && <p className="p-4 text-slate">Search could not load. Check your connection and try again.</p>}
            {deferred.trim() && entries && !results.length && (
              <p className="p-4 text-slate">
                Nothing matches “{deferred.trim()}”. Try a brand, like Anua, or a need, like acne.
              </p>
            )}
            <ul>
              {results.map((product) => {
                const variant = defaultVariant(product.variants);
                return (
                  <li key={product.slug}>
                    <Link href={`/product/${product.slug}`} onClick={onClose} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-mist">
                      <span className="w-16 shrink-0">
                        <ProductFrame image={product.image} alt="" sizes="64px" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="eyebrow block !text-[0.625rem] text-slate">{product.brandName}</span>
                        <span className="line-clamp-2 text-[0.9375rem] font-medium leading-snug">{product.name}</span>
                        <span className="text-sm font-bold tabular-nums">
                          {formatPrice(variant.price)}
                          {isSoldOut(product.variants) && <span className="ml-2 font-medium text-slate">Sold out</span>}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
