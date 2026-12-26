import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getBrands, getCategories, getConcerns } from "@/lib/catalog";
import type { ProductSummary } from "@/lib/product-utils";
import { ShopBrowser, ShopView } from "./shop-browser";

interface Props {
  title: string;
  description: string;
  products: ProductSummary[];
  crumbs: { name: string; href: string }[];
  /** The facet already fixed by the page itself. */
  locked?: "category" | "concern";
  current?: string;
}

export async function CatalogPage({ title, description, products, crumbs, locked, current }: Props) {
  const [categories, concerns, brands] = await Promise.all([getCategories(), getConcerns(), getBrands()]);
  // Only offer options that exist in this set.
  const has = (test: (p: ProductSummary) => boolean) => products.some(test);
  const facets = {
    category: locked === "category" ? [] : categories.filter((c) => has((p) => p.categorySlug === c.slug)).map((c) => ({ value: c.slug, label: c.name })),
    concern: locked === "concern" ? [] : concerns.filter((c) => has((p) => p.concernSlugs.includes(c.slug))).map((c) => ({ value: c.slug, label: c.name })),
    brand: brands.filter((b) => has((p) => p.brandSlug === b.slug)).map((b) => ({ value: b.slug, label: b.name })),
  };
  const siblings =
    locked === "category"
      ? categories.map((c) => ({ href: `/category/${c.slug}`, slug: c.slug, name: c.name }))
      : locked === "concern"
        ? concerns.map((c) => ({ href: `/concern/${c.slug}`, slug: c.slug, name: c.name }))
        : [];

  return (
    <div className="shell pb-20 pt-1">
      <Breadcrumbs items={crumbs} />
      <header className="pb-6 pt-2">
        <h1 className="display text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">{title}</h1>
        <p className="mt-1 max-w-xl text-slate">{description}</p>
        {siblings.length > 0 && (
          <nav aria-label={locked === "category" ? "Other categories" : "Other concerns"} className="-mx-4 mt-4 overflow-x-auto px-4 py-1 no-scrollbar sm:mx-0 sm:px-1">
            <ul className="flex gap-2 sm:flex-wrap">
              {siblings.map((item) => (
                <li key={item.slug} className="shrink-0">
                  <Link
                    href={item.href}
                    aria-current={item.slug === current ? "page" : undefined}
                    className="flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold hover:border-navy aria-[current=page]:border-navy aria-[current=page]:bg-navy aria-[current=page]:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
      {/* The static page ships the unfiltered view; filters from the URL apply once loaded. */}
      <Suspense fallback={<ShopView products={products} facets={facets} />}>
        <ShopBrowser products={products} facets={facets} />
      </Suspense>
    </div>
  );
}
