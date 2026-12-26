/**
 * One-off content collector for the old KSA site.
 *
 *   npm run scrape            discover listings, fetch selected products, pages and images
 *
 * One request at a time with a short delay. Responses are cached in scripts/.cache so a
 * rerun does not hit the old site again. The built storefront never imports this file and
 * never calls the old site: it reads only the JSON and images written here.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import * as cheerio from "cheerio";
import sharp from "sharp";
import { SELECTED_SLUGS } from "./selection";

const ORIGIN = "https://www.ksanep.com";
const LOGO_URL = "https://drive.brodox.com/uploads/1730/logo.png";
const DELAY_MS = 350;
const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, "scripts", ".cache");
const RAW_DIR = path.join(ROOT, "data", "raw");
const IMAGE_DIR = path.join(ROOT, "public", "products");

const CATEGORY_PATHS: Record<string, string> = {
  "skincare-tools": "/category/skincare-tools/16733",
  "hair-care": "/category/hair-care/18347",
  makeup: "/category/makeup/20617",
  "eye-care": "/category/eye-care/16731",
  cleansers: "/category/cleansers/16724",
  toners: "/category/toners/16725",
  serums: "/category/serums/16726",
  moisturizers: "/category/moisturizers/16727",
  sunscreen: "/category/sunscreen/16728",
};

const CONCERN_PATHS: Record<string, string> = {
  pigmentation: "/category/anti-pigmentation/17891",
  acne: "/category/anti-acne/17909",
  ageing: "/category/anti-ageing/17884",
};

const PAGE_PATHS: Record<string, string> = {
  about: "/page/about-us",
  delivery: "/page/delivery-shipping-policy",
  privacy: "/page/privacy-policy",
};

const failures: { url: string; reason: string }[] = [];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const hash = (value: string) => createHash("sha1").update(value).digest("hex").slice(0, 16);
const tidy = (value: string) => value.replace(/\s+/g, " ").trim();

async function fetchBytes(url: string): Promise<Buffer | null> {
  const cached = path.join(CACHE_DIR, hash(url));
  if (existsSync(cached)) return readFile(cached);

  await sleep(DELAY_MS);
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "storefront-content-migration" },
      signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const body = Buffer.from(await response.arrayBuffer());
    await writeFile(cached, body);
    return body;
  } catch (error) {
    failures.push({ url, reason: error instanceof Error ? error.message : String(error) });
    return null;
  }
}

async function fetchPage(url: string) {
  const body = await fetchBytes(url);
  return body ? cheerio.load(body.toString("utf8")) : null;
}

async function listProductSlugs(categoryPath: string): Promise<string[]> {
  const slugs: string[] = [];
  for (let page = 1; page <= 20; page++) {
    const url = `${ORIGIN}${categoryPath}${page > 1 ? `?page=${page}` : ""}`;
    const $ = await fetchPage(url);
    if (!$) break;
    const found = $("#renderFilter .trendora-product-card a[href*='/product/']")
      .toArray()
      .map((el) => ($(el).attr("href") ?? "").split("/product/")[1]?.split("?")[0])
      .filter((slug): slug is string => Boolean(slug));
    const fresh = found.filter((slug) => !slugs.includes(slug));
    slugs.push(...fresh);
    const hasNext = $(`#paginationRender a[rel='next']`).length > 0;
    if (!fresh.length || !hasNext) break;
  }
  return slugs;
}

const money = (value: string | undefined) => {
  const amount = Math.round(Number((value ?? "").replace(/[^\d.]/g, "")));
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

/** Text blocks of the long description, keeping list items as separate lines. */
function blocks($: cheerio.CheerioAPI, selector: string): string[] {
  const root = $(selector).first().clone();
  root.find("br").replaceWith("\n");
  root.find("p, li, h1, h2, h3, h4, h5, div").append("\n");
  return root
    .text()
    .split("\n")
    .map(tidy)
    .filter(Boolean);
}

async function toWebp(url: string, file: string) {
  const target = path.join(IMAGE_DIR, file);
  const bytes = await fetchBytes(url);
  if (!bytes) return null;
  try {
    const image = sharp(bytes).rotate().flatten({ background: "#ffffff" });
    const output = await image
      .resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer();
    await writeFile(target, output);
    return describeImage(output, `/products/${file}`);
  } catch (error) {
    failures.push({ url, reason: `image: ${error instanceof Error ? error.message : error}` });
    return null;
  }
}

/** Records size and whether the outer edge is near-white, so the UI can frame it consistently. */
async function describeImage(buffer: Buffer, src: string) {
  const { width = 0, height = 0 } = await sharp(buffer).metadata();
  const size = 64;
  const { data, info } = await sharp(buffer)
    .resize(size, size, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let edge = 0;
  let white = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (x > 1 && x < size - 2 && y > 1 && y < size - 2) continue;
      const i = (y * size + x) * info.channels;
      edge++;
      if (data[i] > 236 && data[i + 1] > 236 && data[i + 2] > 236) white++;
    }
  }
  return { src, width, height, whiteBackground: white / edge > 0.9 };
}

async function scrapeProduct(slug: string) {
  const url = `${ORIGIN}/product/${slug}`;
  const $ = await fetchPage(url);
  if (!$) return null;

  const name = tidy($("h1.starlight-product-title").first().text());
  const price = money($("[brodox-target='brodox-product-hidden-display-price']").attr("value"));
  if (!name || !price) {
    failures.push({ url, reason: "no name or price on page" });
    return null;
  }
  const crossed = money($("[brodox-target='brodox-product-hidden-crossed-price']").attr("value"));
  const oosStyle = $(".starlight-product-stock-status.out-of-stock").attr("style") ?? "";

  let brand = "";
  let sku = "";
  $("script[type='application/ld+json']").each((_, el) => {
    const raw = $(el).text().replace(/[\u0000-\u001f]+/g, " ");
    brand ||= raw.match(/"brand":\s*\{[^}]*"name":\s*"([^"]*)"/)?.[1] ?? "";
    sku ||= raw.match(/"sku":\s*"([^"]*)"/)?.[1] ?? "";
  });

  const imageUrls = [
    ...new Set(
      $(".starlight-product-gallery img.starlight-product-image")
        .toArray()
        .map((el) => $(el).attr("src") ?? "")
        .filter(Boolean)
        .map((src) => (src.startsWith("//") ? `https:${src}` : src).replace("_small", "")),
    ),
  ].slice(0, 3);

  const images = [];
  for (const [index, imageUrl] of imageUrls.entries()) {
    const image = await toWebp(imageUrl, `${slug}-${index + 1}.webp`);
    if (image) images.push(image);
  }

  return {
    slug,
    sourceUrl: url,
    name,
    brand: tidy(brand),
    sku,
    price,
    compareAtPrice: crossed && crossed > price ? crossed : null,
    inStock: /display:\s*none/.test(oosStyle),
    hasOptions: $(".starlight-product-options").children().length > 0,
    summary: blocks($, ".starlight-description-content"),
    details: blocks($, "#description .card-body"),
    images,
  };
}

async function main() {
  await Promise.all(
    [CACHE_DIR, RAW_DIR, IMAGE_DIR].map((dir) => mkdir(dir, { recursive: true })),
  );

  const categories: Record<string, string[]> = {};
  for (const [key, categoryPath] of Object.entries(CATEGORY_PATHS)) {
    categories[key] = await listProductSlugs(categoryPath);
    console.log(`category ${key}: ${categories[key].length}`);
  }
  const concerns: Record<string, string[]> = {};
  for (const [key, concernPath] of Object.entries(CONCERN_PATHS)) {
    concerns[key] = await listProductSlugs(concernPath);
    console.log(`concern ${key}: ${concerns[key].length}`);
  }

  const home = await fetchPage(`${ORIGIN}/`);
  const featured = home
    ? home("h2")
        .filter((_, el) => /besties/i.test(home(el).text()))
        .closest("section, .container, .container-fluid")
        .find("[data-url*='/product/'], a[href*='/product/']")
        .toArray()
        .map((el) => (home(el).attr("data-url") ?? home(el).attr("href") ?? "").split("/product/")[1])
        .filter(Boolean)
    : [];

  await writeFile(
    path.join(RAW_DIR, "listings.json"),
    JSON.stringify({ categories, concerns, featured: [...new Set(featured)] }, null, 2),
  );

  const products = [];
  for (const [index, slug] of SELECTED_SLUGS.entries()) {
    const product = await scrapeProduct(slug);
    if (product) products.push(product);
    console.log(`product ${index + 1}/${SELECTED_SLUGS.length} ${product ? "ok " : "SKIP"} ${slug}`);
  }
  if (products.length) {
    await writeFile(path.join(RAW_DIR, "products.json"), JSON.stringify(products, null, 2));
  }

  const pages: Record<string, string[]> = {};
  for (const [key, pagePath] of Object.entries(PAGE_PATHS)) {
    const $ = await fetchPage(`${ORIGIN}${pagePath}`);
    if (!$) continue;
    $("header, footer, script, style, template, svg, .offcanvas, .modal").remove();
    pages[key] = blocks($, "body");
  }
  if (home) {
    home("header, footer, script, style, template, svg, .offcanvas, .modal").remove();
    const all = blocks(home, "body");
    const start = all.findIndex((line) => line === "FAQ");
    pages.faq = start >= 0 ? all.slice(start) : [];
  }
  await writeFile(path.join(RAW_DIR, "pages.json"), JSON.stringify(pages, null, 2));

  const logo = await fetchBytes(LOGO_URL);
  if (logo) {
    await mkdir(path.join(ROOT, "public", "brand"), { recursive: true });
    await writeFile(path.join(ROOT, "public", "brand", "logo-original.png"), logo);
  }

  await writeFile(path.join(RAW_DIR, "failures.json"), JSON.stringify(failures, null, 2));
  console.log(`\n${products.length} products saved, ${failures.length} failed requests`);
  for (const failure of failures) console.log(`  FAILED ${failure.url} (${failure.reason})`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
