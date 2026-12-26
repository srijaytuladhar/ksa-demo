import { getCategories, getConcerns, getProducts } from "@/lib/catalog";
import { toSummary } from "@/lib/product-utils";

export const dynamic = "force-static";

export async function GET() {
  const [products, categories, concerns] = await Promise.all([getProducts(), getCategories(), getConcerns()]);

  return Response.json(
    products.map((product) => ({
      ...toSummary(product),
      keywords: [
        product.name,
        product.brandName,
        categories.find((c) => c.slug === product.categorySlug)?.name,
        ...product.concernSlugs.map((slug) => concerns.find((c) => c.slug === slug)?.name),
        ...product.aliases,
        ...product.variants.map((v) => v.label),
      ]
        .join(" ")
        .toLowerCase(),
    })),
  );
}
