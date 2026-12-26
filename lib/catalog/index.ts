/**
 * The only door to catalogue data. Everything here is async so that a real API or
 * inventory system can replace this folder without changes to the UI.
 */
import brandData from "@/data/catalog/brands.json";
import productData from "@/data/catalog/products.json";
import { toSummary, type ProductSummary } from "@/lib/product-utils";
import { ROUTINE_CONCERNS, ROUTINE_RULES, ROUTINE_STEPS, type RoutineConcern, type RoutineStepKey } from "./routines";
import { CATEGORIES, CONCERNS } from "./taxonomy";
import type { Brand, Category, Concern, Product } from "./types";

export type { Brand, Category, Concern, Product, ProductImage, StockStatus, Variant } from "./types";
export { ROUTINE_STEPS, ROUTINE_CONCERNS, type RoutineConcern, type RoutineStepKey };

const products = productData as Product[];
const brands = brandData as Brand[];

/** Featured products first, then by name, with sold-out ones last. */
function defaultOrder(a: Product, b: Product) {
  const soldOut = (p: Product) => Number(p.variants.every((v) => v.stockStatus === "out_of_stock"));
  return (
    soldOut(a) - soldOut(b) ||
    (a.featuredRank ?? 999) - (b.featuredRank ?? 999) ||
    a.name.localeCompare(b.name, "en")
  );
}

export interface ProductQuery {
  category?: string;
  concern?: string;
  brand?: string;
}

export async function getProducts(query: ProductQuery = {}): Promise<Product[]> {
  return products
    .filter(
      (product) =>
        (!query.category || product.categorySlug === query.category) &&
        (!query.concern || product.concernSlugs.includes(query.concern)) &&
        (!query.brand || product.brandSlug === query.brand),
    )
    .sort(defaultOrder);
}

export async function getProductSummaries(query: ProductQuery = {}): Promise<ProductSummary[]> {
  return (await getProducts(query)).map(toSummary);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug);
}

export async function getFeaturedProducts(limit = 10): Promise<ProductSummary[]> {
  return (await getProducts()).filter((p) => p.featuredRank !== undefined).slice(0, limit).map(toSummary);
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<ProductSummary[]> {
  const score = (other: Product) =>
    (other.categorySlug === product.categorySlug ? 3 : 0) +
    (other.brandSlug === product.brandSlug ? 2 : 0) +
    other.concernSlugs.filter((c) => product.concernSlugs.includes(c)).length;

  return (await getProducts())
    .filter((other) => other.slug !== product.slug && score(other) > 0)
    .filter((other) => other.variants.some((v) => v.stockStatus === "in_stock"))
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit)
    .map(toSummary);
}

export async function getBrands(): Promise<Brand[]> {
  return brands;
}

export async function getCategories(): Promise<(Category & { count: number })[]> {
  return CATEGORIES.map((category) => ({
    ...category,
    count: products.filter((p) => p.categorySlug === category.slug).length,
  })).filter((category) => category.count > 0);
}

export async function getCategoryBySlug(slug: string) {
  return (await getCategories()).find((category) => category.slug === slug);
}

export async function getConcerns(): Promise<(Concern & { count: number })[]> {
  return CONCERNS.map((concern) => ({
    ...concern,
    count: products.filter((p) => p.concernSlugs.includes(concern.slug)).length,
  })).filter((concern) => concern.count > 0);
}

export async function getConcernBySlug(slug: string) {
  return (await getConcerns()).find((concern) => concern.slug === slug);
}

export type Routines = Record<RoutineConcern, Record<RoutineStepKey, ProductSummary[]>>;

/** Candidates per step: in stock, in preference order. */
export async function getRoutines(): Promise<Routines> {
  const resolve = (slugs: string[]) =>
    slugs
      .map((slug) => products.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p?.variants.some((v) => v.stockStatus === "in_stock")))
      .map(toSummary);

  return Object.fromEntries(
    ROUTINE_CONCERNS.map((concern) => [
      concern,
      Object.fromEntries(ROUTINE_STEPS.map((step) => [step.key, resolve(ROUTINE_RULES[concern][step.key])])),
    ]),
  ) as Routines;
}
