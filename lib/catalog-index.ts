"use client";

import { useEffect, useState } from "react";
import type { ProductSummary } from "@/lib/product-utils";

export type SearchEntry = ProductSummary & { keywords: string };

let request: Promise<SearchEntry[]> | null = null;

/** The static catalogue index, fetched once and only when something needs it. */
export function loadCatalogIndex() {
  request ??= fetch("/search-index")
    .then((response) => {
      if (!response.ok) throw new Error("index unavailable");
      return response.json() as Promise<SearchEntry[]>;
    })
    .catch((error) => {
      request = null;
      throw error;
    });
  return request;
}

export function useCatalogIndex(enabled = true) {
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    loadCatalogIndex()
      .then((data) => !cancelled && setEntries(data))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { entries, failed };
}
