import { defaultVariant, isSoldOut, type ProductSummary } from "@/lib/product-utils";

export const PRICE_BANDS = [
  { value: "0-1500", label: "Under Rs 1,500", min: 0, max: 1499 },
  { value: "1500-3000", label: "Rs 1,500 to 2,999", min: 1500, max: 2999 },
  { value: "3000-5000", label: "Rs 3,000 to 4,999", min: 3000, max: 4999 },
  { value: "5000-up", label: "Rs 5,000 and above", min: 5000, max: Infinity },
];

export const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "saving", label: "Biggest saving" },
  { value: "name", label: "Name: A to Z" },
];

export interface Filters {
  category: string[];
  concern: string[];
  brand: string[];
  price: string;
  inStock: boolean;
  sort: string;
}

export const EMPTY_FILTERS: Filters = { category: [], concern: [], brand: [], price: "", inStock: false, sort: "featured" };

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

export function parseFilters(params: URLSearchParams): Filters {
  const price = params.get("price") ?? "";
  const sort = params.get("sort") ?? "featured";
  return {
    category: list(params.get("category")),
    concern: list(params.get("concern")),
    brand: list(params.get("brand")),
    price: PRICE_BANDS.some((b) => b.value === price) ? price : "",
    inStock: params.get("stock") === "1",
    sort: SORTS.some((s) => s.value === sort) ? sort : "featured",
  };
}

export function toQuery(filters: Filters) {
  const params = new URLSearchParams();
  for (const key of ["category", "concern", "brand"] as const) {
    if (filters[key].length) params.set(key, filters[key].join(","));
  }
  if (filters.price) params.set("price", filters.price);
  if (filters.inStock) params.set("stock", "1");
  if (filters.sort !== "featured") params.set("sort", filters.sort);
  return params.toString().replace(/%2C/g, ",");
}

const price = (p: ProductSummary) => defaultVariant(p.variants).price;
const saving = (p: ProductSummary) => {
  const v = defaultVariant(p.variants);
  return v.compareAtPrice ? (v.compareAtPrice - v.price) / v.compareAtPrice : 0;
};

export function applyFilters(products: ProductSummary[], f: Filters) {
  const band = PRICE_BANDS.find((b) => b.value === f.price);
  const matches = products.filter(
    (p) =>
      (!f.category.length || f.category.includes(p.categorySlug)) &&
      (!f.concern.length || f.concern.some((c) => p.concernSlugs.includes(c))) &&
      (!f.brand.length || f.brand.includes(p.brandSlug)) &&
      (!band || p.variants.some((v) => v.price >= band.min && v.price <= band.max)) &&
      (!f.inStock || !isSoldOut(p.variants)),
  );
  const compare: Record<string, (a: ProductSummary, b: ProductSummary) => number> = {
    "price-asc": (a, b) => price(a) - price(b),
    "price-desc": (a, b) => price(b) - price(a),
    saving: (a, b) => saving(b) - saving(a),
    name: (a, b) => a.name.localeCompare(b.name, "en"),
  };
  return compare[f.sort] ? [...matches].sort(compare[f.sort]) : matches;
}
