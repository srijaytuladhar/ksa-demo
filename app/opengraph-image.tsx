import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "KSA Korean Skin Aesthetic: authentic skincare in Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public", "brand", "logo.png"), "base64");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#0f1838", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 280, height: 280, borderRadius: 280, background: "#ffffff" }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={`data:image/png;base64,${logo}`} width={240} height={233} style={{ objectFit: "contain" }} />
        </div>
        <div style={{ display: "flex", fontSize: 60, marginTop: 44 }}>Korean Skin Aesthetic</div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 14, color: "#c7d0dd" }}>
          Authentic skincare, delivered across Nepal
        </div>
      </div>
    ),
    size,
  );
}
