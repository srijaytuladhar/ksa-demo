/** Small, dependency-free helpers that are safe to use in client components. */
import type { Product, ProductImage, Variant } from "@/lib/catalog/types";

export interface ProductSummary {
  slug: string;
  name: string;
  brandName: string;
  brandSlug: string;
  categorySlug: string;
  concernSlugs: string[];
  optionName?: "Size" | "Shade";
  featuredRank?: number;
  image: ProductImage;
  variants: Pick<Variant, "sku" | "label" | "price" | "compareAtPrice" | "stockStatus">[];
}

/** The first variant a shopper can actually buy, or the first one if all are sold out. */
export function defaultVariant<T extends Pick<Variant, "stockStatus">>(variants: T[]): T {
  return variants.find((v) => v.stockStatus === "in_stock") ?? variants[0];
}

export const isSoldOut = (variants: Pick<Variant, "stockStatus">[]) =>
  variants.every((v) => v.stockStatus === "out_of_stock");

export function toSummary(product: Product): ProductSummary {
  return {
    slug: product.slug,
    name: product.name,
    brandName: product.brandName,
    brandSlug: product.brandSlug,
    categorySlug: product.categorySlug,
    concernSlugs: product.concernSlugs,
    optionName: product.optionName,
    featuredRank: product.featuredRank,
    image: defaultVariant(product.variants).images[0],
    variants: product.variants.map(({ sku, label, price, compareAtPrice, stockStatus }) => ({
      sku,
      label,
      price,
      compareAtPrice,
      stockStatus,
    })),
  };
}
