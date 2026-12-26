import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getProductBySlug, getProducts } from "@/lib/catalog";
import { defaultVariant } from "@/lib/product-utils";
import { formatPrice } from "@/lib/shop";

export const alt = "Product from KSA Korean Skin Aesthetic";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getProducts()).map((product) => ({ slug: product.slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const product = (await getProductBySlug((await params).slug))!;
  const variant = defaultVariant(product.variants);
  // The image renderer cannot read WebP, so convert the photo first.
  const source = await readFile(path.join(process.cwd(), "public", variant.images[0].src));
  const photo = await sharp(source).resize(520, 520, { fit: "contain", background: "#ffffff" }).png().toBuffer();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#eaf0f7", color: "#1b2858", padding: 55 }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${photo.toString("base64")}`} width={520} height={520} style={{ borderRadius: 28 }} />
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 55, width: 500 }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#4a5475" }}>{product.brandName.toUpperCase()}</div>
          <div style={{ display: "flex", fontSize: 48, lineHeight: 1.15, marginTop: 14 }}>{product.name}</div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 26 }}>{formatPrice(variant.price)}</div>
          <div style={{ display: "flex", fontSize: 26, marginTop: 34, color: "#136c98" }}>KSA Korean Skin Aesthetic</div>
        </div>
      </div>
    ),
    size,
  );
}
