import Link from "next/link";
import { JsonLd } from "./json-ld";
import { siteUrl } from "@/lib/shop";

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const trail = [{ name: "Home", href: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex items-center gap-x-1.5 text-sm text-slate">
          {trail.map((item, index) => (
            <li key={item.href} className="flex shrink-0 items-center gap-1.5 last:min-w-0 last:shrink">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === trail.length - 1 ? (
                <span aria-current="page" className="truncate py-3">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="inline-flex min-h-11 min-w-8 items-center underline-offset-4 hover:underline">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: new URL(item.href, siteUrl()).toString(),
          })),
        }}
      />
    </>
  );
}
