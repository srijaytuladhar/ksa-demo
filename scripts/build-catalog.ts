/**
 * Merges the scraped facts (data/raw) with the edited copy (scripts/editorial.ts) into
 * data/catalog, which only lib/catalog reads. No network access.
 *
 *   npm run catalog
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { EDITORIAL, type EditorialSource } from "./editorial";
import type { Product, ProductImage } from "../lib/catalog/types";

interface RawProduct {
  slug: string;
  sku: string;
  price: number;
  compareAtPrice: number | null;
  inStock: boolean;
  name: string;
  images: ProductImage[];
}

const ROOT = process.cwd();
const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/['’.]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const readJson = async <T>(file: string) =>
  JSON.parse(await readFile(path.join(ROOT, file), "utf8")) as T;

async function cropImage(image: ProductImage, crop: NonNullable<EditorialSource["crop"]>) {
  const src = image.src.replace(/\.webp$/, "-crop.webp");
  await sharp(path.join(ROOT, "public", image.src))
    .extract({ left: crop.left, top: crop.top, width: crop.size, height: crop.size })
    .webp({ quality: 85 })
    .toFile(path.join(ROOT, "public", src));
  return { ...image, src, width: crop.size, height: crop.size };
}

async function main() {
  const raw = await readJson<RawProduct[]>("data/raw/products.json");
  const listings = await readJson<{
    concerns: Record<string, string[]>;
    featured: string[];
  }>("data/raw/listings.json");
  const bySlug = new Map(raw.map((product) => [product.slug, product]));
  const used = new Set<string>();
  const brands = new Map<string, string>();

  for (const source of EDITORIAL.flatMap((entry) => entry.sources)) {
    const data = bySlug.get(source.from);
    const index = source.images[0];
    if (source.crop && data?.images[index]) {
      data.images[index] = await cropImage(data.images[index], source.crop);
    }
  }

  const products = EDITORIAL.map((entry): Product => {
    const sources = entry.sources.map((source) => {
      const data = bySlug.get(source.from);
      if (!data) throw new Error(`No scraped data for ${source.from}`);
      used.add(source.from);
      return { source, data };
    });

    const brandSlug = slugify(entry.brand);
    brands.set(brandSlug, entry.brand);

    const pick = (data: RawProduct, indexes: number[]) =>
      indexes.flatMap((index) => (data.images[index] ? [data.images[index]] : []));
    // Variants without their own lead photo share the first one that has it.
    const shared = sources.map(({ source, data }) => pick(data, source.images)).find((list) => list.length) ?? [];

    const variants = sources.map(({ source, data }) => {
      const own = pick(data, source.images);
      const size = data.name.match(/(\d+(?:\.\d+)?)\s?(ml|g)\b/i);
      return {
        sku: data.sku || `KS-${slugify(data.slug)}`,
        label: source.label ?? (size ? `${size[1]}${size[2].toLowerCase()}` : ""),
        note: source.note,
        price: data.price,
        compareAtPrice: data.compareAtPrice ?? undefined,
        stockStatus: data.inStock ? ("in_stock" as const) : ("out_of_stock" as const),
        images: own.length ? own : shared,
      };
    });

    const inList = (list: string[]) => sources.some(({ source }) => list.includes(source.from));
    const concernSlugs = Object.entries(listings.concerns)
      .filter(([, list]) => inList(list))
      .map(([key]) => key);
    if (entry.category === "eye-care") concernSlugs.push("eye-care");
    if (entry.category === "hair-care") concernSlugs.push("hair");

    const ranks = sources
      .map(({ source }) => listings.featured.indexOf(source.from))
      .filter((index) => index >= 0);

    return {
      slug: entry.slug,
      name: entry.name,
      brandSlug,
      brandName: entry.brand,
      categorySlug: entry.category,
      concernSlugs,
      optionName: entry.optionName,
      description: entry.blurb,
      highlights: entry.highlights ?? [],
      benefits: entry.benefits,
      howToUse: entry.howTo,
      aliases: entry.aliases ?? [],
      featuredRank: ranks.length ? Math.min(...ranks) : undefined,
      variants,
    };
  });

  const unused = raw.filter((product) => !used.has(product.slug)).map((product) => product.slug);
  if (unused.length) console.warn("Scraped but not published:", unused.join(", "));

  await mkdir(path.join(ROOT, "data", "catalog"), { recursive: true });
  await writeFile(path.join(ROOT, "data/catalog/products.json"), JSON.stringify(products, null, 1));
  await writeFile(
    path.join(ROOT, "data/catalog/brands.json"),
    JSON.stringify(
      [...brands]
        .map(([slug, name]) => ({ slug, name }))
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
      null,
      1,
    ),
  );

  const count = (test: (p: Product) => boolean) => products.filter(test).length;
  console.log(`${products.length} products, ${brands.size} brands`);
  const tally = new Map<string, number>();
  for (const p of products) tally.set(p.categorySlug, (tally.get(p.categorySlug) ?? 0) + 1);
  console.log("categories", Object.fromEntries(tally));
  for (const concern of ["pigmentation", "acne", "ageing", "eye-care", "hair"]) {
    console.log(`concern ${concern}: ${count((p) => p.concernSlugs.includes(concern))}`);
  }
  console.log(`fully out of stock: ${count((p) => p.variants.every((v) => v.stockStatus === "out_of_stock"))}`);
  console.log(`featured: ${count((p) => p.featuredRank !== undefined)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
