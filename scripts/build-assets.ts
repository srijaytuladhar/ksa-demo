/**
 * Prepares brand assets from the scraped files. No network access.
 *
 *   npm run assets
 *
 * - trims the logo and makes the browser icon
 * - cuts a few catalogue bottles out of their plain white photos for the hero
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND = path.join(ROOT, "public", "brand");
const PRODUCTS = path.join(ROOT, "public", "products");

/** Flood-fills the near-white backdrop from the edges and makes it transparent. */
async function cutOut(file: string, tolerance = 14) {
  const { data, info } = await sharp(path.join(PRODUCTS, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const seen = new Uint8Array(width * height);
  const stack: number[] = [];
  const isBackdrop = (p: number) => {
    const i = p * 4;
    return Math.min(data[i], data[i + 1], data[i + 2]) >= 255 - tolerance;
  };
  const push = (p: number) => {
    if (!seen[p] && isBackdrop(p)) {
      seen[p] = 1;
      stack.push(p);
    }
  };
  for (let x = 0; x < width; x++) {
    push(x);
    push((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    push(y * width);
    push(y * width + width - 1);
  }
  while (stack.length) {
    const p = stack.pop()!;
    data[p * 4 + 3] = 0;
    const x = p % width;
    if (x > 0) push(p - 1);
    if (x < width - 1) push(p + 1);
    if (p >= width) push(p - width);
    if (p < width * (height - 1)) push(p + width);
  }
  // Soften the one-pixel fringe left at the edge of the cut.
  for (let p = width; p < width * (height - 1); p++) {
    if (data[p * 4 + 3] && (seen[p - 1] || seen[p + 1] || seen[p - width] || seen[p + width])) {
      data[p * 4 + 3] = 150;
    }
  }
  return sharp(data, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer()
    .then((png) => sharp(png).trim({ threshold: 1 }).png().toBuffer());
}

/** Bottles standing on a shared baseline, from back to front. */
const HERO = [
  { file: "la-roche-posay-mela-b3-facial-gel-cleanser-200ml-2.webp", x: 0.2, height: 0.9 },
  { file: "medicube-collagen-night-wrapping-mask-75ml-1.webp", x: 0.79, height: 0.72 },
  { file: "medicube-zero-pore-pad-20-70-pads-1.webp", x: 0.595, height: 0.42 },
  { file: "cosrx-salicylic-acid-daily-gentle-cleanser-150ml-1.webp", x: 0.4, height: 0.7 },
];

async function main() {
  await mkdir(BRAND, { recursive: true });

  const logo = sharp(path.join(BRAND, "logo-original.png")).trim({ threshold: 10 });
  const emblem = await logo.png().toBuffer();
  await sharp(emblem).toFile(path.join(BRAND, "logo.png"));
  await sharp(emblem)
    .resize(192, 192, { fit: "contain", background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .png()
    .toFile(path.join(ROOT, "app", "icon.png"));

  const width = 900;
  const height = 720;
  const layers = [];
  const shadows: string[] = [];
  for (const item of HERO) {
    const cut = await cutOut(item.file);
    const bottle = await sharp(cut)
      .resize({ height: Math.round(height * 0.9 * item.height), fit: "inside" })
      .png()
      .toBuffer();
    const meta = await sharp(bottle).metadata();
    const left = Math.round(width * item.x - meta.width / 2);
    const top = height - 40 - meta.height;
    shadows.push(
      `<ellipse cx="${left + meta.width / 2}" cy="${height - 40}" rx="${meta.width * 0.56}" ry="13" fill="#1b2858" opacity="0.22"/>`,
    );
    layers.push({ input: bottle, left, top });
  }
  const shadow = await sharp(
    Buffer.from(`<svg width="${width}" height="${height}">${shadows.join("")}</svg>`),
  )
    .blur(7)
    .png()
    .toBuffer();

  await sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: shadow, left: 0, top: 0 }, ...layers])
    .webp({ quality: 86, alphaQuality: 90 })
    .toFile(path.join(BRAND, "hero-bottles.webp"));

  console.log("brand assets written");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
