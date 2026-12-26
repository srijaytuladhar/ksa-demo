import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/shop/catalog-page";
import { getCategories, getCategoryBySlug, getProductSummaries } from "@/lib/catalog";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCategories()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) return {};
  return {
    title: category.name,
    description: `${category.description} Authentic products, delivered across Nepal.`,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { title: category.name, description: category.description },
  };
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) notFound();

  return (
    <CatalogPage
      title={category.name}
      description={category.description}
      products={await getProductSummaries({ category: category.slug })}
      crumbs={[{ name: category.name, href: `/category/${category.slug}` }]}
      locked="category"
      current={category.slug}
    />
  );
}
