import { formatPrice } from "@/lib/shop";

interface Props {
  price: number;
  compareAtPrice?: number;
  size?: "sm" | "lg";
  showSaving?: boolean;
  from?: boolean;
}

export function Price({ price, compareAtPrice, size = "sm", showSaving, from }: Props) {
  const saving = compareAtPrice && compareAtPrice > price ? compareAtPrice - price : 0;
  const large = size === "lg";

  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums">
      {from && <span className="text-sm text-slate">From</span>}
      <span className={`font-bold ${large ? "text-3xl" : "text-base"} ${saving ? "text-sale" : "text-navy"}`}>
        {saving > 0 && <span className="sr-only">Sale price </span>}
        {formatPrice(price)}
      </span>
      {saving > 0 && (
        <del className={`text-slate ${large ? "text-lg" : "text-sm"}`}>
          <span className="sr-only">Was </span>
          {formatPrice(compareAtPrice!)}
        </del>
      )}
      {showSaving && saving > 0 && (
        <span className="w-full text-sm font-semibold text-sale">
          You save {formatPrice(saving)} ({Math.round((saving / compareAtPrice!) * 100)}% off)
        </span>
      )}
    </p>
  );
}
