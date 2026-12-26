import type { Metadata } from "next";
import { CatalogPage } from "@/components/shop/catalog-page";
import { getProductSummaries } from "@/lib/catalog";

const description = "Every product on the KSA shelf. Filter by need, brand, price or what is in stock.";

export const metadata: Metadata = {
  title: "Shop all",
  description,
  alternates: { canonical: "/shop" },
  openGraph: { title: "Shop all", description },
};

export default async function ShopPage() {
  return (
    <CatalogPage
      title="Shop all"
      description={description}
      products={await getProductSummaries()}
      crumbs={[{ name: "Shop all", href: "/shop" }]}
    />
  );
}
