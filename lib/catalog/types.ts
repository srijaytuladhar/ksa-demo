export type StockStatus = "in_stock" | "out_of_stock";

export interface ProductImage {
  src: string;
  width: number;
  height: number;
  /** The photo sits on a plain light backdrop, so it can blend into the product frame. */
  whiteBackground: boolean;
}

export interface Variant {
  sku: string;
  /** Size or shade, e.g. "50ml" or "Fiji L5". Empty when the product has neither. */
  label: string;
  note?: string;
  price: number;
  compareAtPrice?: number;
  stockStatus: StockStatus;
  /** Left empty until a real inventory source exists. */
  stockQuantity?: number;
  images: ProductImage[];
}

export interface Product {
  slug: string;
  name: string;
  brandSlug: string;
  brandName: string;
  categorySlug: string;
  concernSlugs: string[];
  optionName?: "Size" | "Shade";
  description: string;
  highlights: string[];
  benefits: string[];
  howToUse: string[];
  /** Other names shoppers search for. */
  aliases: string[];
  /** Position in the shop's own featured list; lower comes first. */
  featuredRank?: number;
  variants: Variant[];
}

export interface Brand {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Concern {
  slug: string;
  name: string;
  description: string;
}
