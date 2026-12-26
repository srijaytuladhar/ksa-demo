import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogPage } from "@/components/shop/catalog-page";
import { getConcernBySlug, getConcerns, getProductSummaries } from "@/lib/catalog";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getConcerns()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/concern/[slug]">): Promise<Metadata> {
  const concern = await getConcernBySlug((await params).slug);
  if (!concern) return {};
  return {
    title: `${concern.name} care`,
    description: `${concern.description} Authentic products, delivered across Nepal.`,
    alternates: { canonical: `/concern/${concern.slug}` },
    openGraph: { title: `${concern.name} care`, description: concern.description },
  };
}

export default async function ConcernPage({ params }: PageProps<"/concern/[slug]">) {
  const concern = await getConcernBySlug((await params).slug);
  if (!concern) notFound();

  return (
    <CatalogPage
      title={concern.name}
      description={concern.description}
      products={await getProductSummaries({ concern: concern.slug })}
      crumbs={[{ name: concern.name, href: `/concern/${concern.slug}` }]}
      locked="concern"
      current={concern.slug}
    />
  );
}
