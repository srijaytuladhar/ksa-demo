import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeliveryEstimate } from "@/components/product/delivery-estimate";
import { ProductCard } from "@/components/product/product-card";
import { ProductView } from "@/components/product/product-view";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { getCategoryBySlug, getProductBySlug, getProducts, getRelatedProducts } from "@/lib/catalog";
import { siteUrl } from "@/lib/shop";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return {};
  const title = `${product.brandName} ${product.name}`;
  return {
    title,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title, description: product.description },
  };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const [category, related] = await Promise.all([
    getCategoryBySlug(product.categorySlug),
    getRelatedProducts(product),
  ]);
  const url = new URL(`/product/${product.slug}`, siteUrl()).toString();

  const sections = [
    { title: "Benefits", items: product.benefits, ordered: false },
    { title: "How to use", items: product.howToUse, ordered: true },
  ].filter((section) => section.items.length);

  return (
    <div className="shell pb-20 pt-1">
      <Breadcrumbs
        items={[
          ...(category ? [{ name: category.name, href: `/category/${category.slug}` }] : []),
          { name: product.name, href: `/product/${product.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${product.brandName} ${product.name}`,
          description: product.description,
          brand: { "@type": "Brand", name: product.brandName },
          category: category?.name,
          image: product.variants.flatMap((v) => v.images.map((i) => new URL(i.src, siteUrl()).toString())),
          offers: product.variants.map((variant) => ({
            "@type": "Offer",
            sku: variant.sku,
            name: variant.label || undefined,
            url,
            price: variant.price,
            priceCurrency: "NPR",
            availability: `https://schema.org/${variant.stockStatus === "in_stock" ? "InStock" : "OutOfStock"}`,
          })),
        }}
      />

      <ProductView product={product}>
        <DeliveryEstimate />

        {(sections.length > 0 || product.highlights.length > 0) && (
          <div className="pt-4">
            {product.highlights.length > 0 && (
              <ul aria-label="Key points" className="mb-6 flex flex-wrap gap-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium">
                    {highlight}
                  </li>
                ))}
              </ul>
            )}
            {sections.map((section) => {
              const List = section.ordered ? "ol" : "ul";
              return (
                <section key={section.title} className="border-t border-line py-5">
                  <h2 className="display text-[1.75rem]">{section.title}</h2>
                  <List className={`mt-3 space-y-2 pl-5 leading-relaxed text-slate marker:text-blue ${section.ordered ? "list-decimal marker:font-semibold" : "list-disc"}`}>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </List>
                </section>
              );
            })}
          </div>
        )}
      </ProductView>

      {related.length > 0 && (
        <section className="pt-12" aria-labelledby="related-title">
          <h2 id="related-title" className="h-section">
            You may also like
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
            {related.map((item) => (
              <li key={item.slug}>
                <ProductCard product={item} sizes="(min-width: 80rem) 290px, (min-width: 48rem) 23vw, 46vw" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
