import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Figtree } from "next/font/google";
import { ClientShell } from "@/components/site/client-shell";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { SHOP, siteUrl } from "@/lib/shop";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const description = `Authentic Korean and international skincare, haircare and makeup, delivered across Nepal with cash on delivery. ${SHOP.location}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "KSA Korean Skin Aesthetic: authentic skincare in Nepal", template: "%s | KSA" },
  description,
  openGraph: { type: "website", siteName: "KSA Korean Skin Aesthetic", locale: "en_US", description },
  twitter: { card: "summary_large_image" },
  verification: { google: "LW0hY6ENgdnXloPEgULgrM_-09N6fMzPH-HMbDCaOm0" },
  // Prototype: kept out of search engines so it does not compete with the live shop.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0f1838" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${figtree.variable}`}>
      <body>
        <a href="#main" className="btn btn-primary sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-[60]">
          Skip to content
        </a>
        <p className="bg-mist px-4 py-2 text-center text-sm font-semibold text-navy">
          Design prototype, not the official KSA store. No orders are taken here.{" "}
          <a href="https://www.ksanep.com/" className="whitespace-nowrap underline underline-offset-2">
            Visit ksanep.com
          </a>
        </p>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ClientShell />
      </body>
    </html>
  );
}
