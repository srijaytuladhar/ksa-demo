import Link from "next/link";
import { CardCartButton, WishlistButton } from "./card-actions";
import { Price } from "./price";
import { ProductFrame } from "./product-frame";
import { defaultVariant, isSoldOut, type ProductSummary } from "@/lib/product-utils";

interface Props {
  product: ProductSummary;
  sizes?: string;
  eager?: boolean;
  heading?: "h2" | "h3";
}

export function ProductCard({
  product,
  sizes = "(min-width: 80rem) 290px, (min-width: 48rem) 31vw, 46vw",
  eager,
  heading: Heading = "h3",
}: Props) {
  const variant = defaultVariant(product.variants);
  const soldOut = isSoldOut(product.variants);
  const prices = new Set(product.variants.map((v) => v.price));
  const options = product.variants.length;

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative">
        <ProductFrame image={product.image} alt="" sizes={sizes} eager={eager} />
        {soldOut && (
          <span className="absolute left-2 top-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate">
            Sold out
          </span>
        )}
        <WishlistButton slug={product.slug} name={product.name} className="!absolute right-1.5 top-1.5 z-10" />
      </div>
      <div className="flex flex-1 flex-col gap-1 pt-3">
        <p className="eyebrow !text-[0.6875rem] text-slate">{product.brandName}</p>
        <Heading className="text-[0.9375rem] font-medium leading-snug sm:text-base">
          <Link
            href={`/product/${product.slug}`}
            className="line-clamp-3 underline-offset-4 after:absolute after:inset-0 group-hover:underline"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="text-sm text-slate">
          {options > 1 ? `${options} ${product.optionName?.toLowerCase()}s` : variant.label}
          {"\u00a0"}
        </p>
        <div className="mt-auto space-y-2.5 pt-1">
          <Price
            price={variant.price}
            compareAtPrice={variant.compareAtPrice}
            from={prices.size > 1}
          />
          <CardCartButton product={product} />
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, eagerCount = 0 }: { products: ProductSummary[]; eagerCount?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} eager={index < eagerCount} heading="h2" />
        </li>
      ))}
    </ul>
  );
}
