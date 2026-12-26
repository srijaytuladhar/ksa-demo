"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { TruckIcon } from "@/components/ui/icons";
import { DELIVERY, formatPrice } from "@/lib/shop";

const NEPAL_OFFSET_MINUTES = 5 * 60 + 45;
const subscribe = () => () => {};
const beforeCutoff = () => new Date(Date.now() + NEPAL_OFFSET_MINUTES * 60_000).getUTCHours() < 10;

export function DeliveryEstimate() {
  // Unknown on the server, so the static page shows the full rule first.
  const early = useSyncExternalStore(subscribe, beforeCutoff, () => null);

  const valley =
    early === null
      ? DELIVERY.valley.time
      : early
        ? "Confirm before 10 AM today and it generally arrives the same day"
        : "Confirmed now, it generally arrives in 1–2 business days";

  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="flex items-center gap-2 font-semibold">
        <TruckIcon className="text-blue" /> Delivery
      </p>
      <dl className="mt-2 space-y-2 text-[0.9375rem]">
        <div>
          <dt className="font-semibold">
            {DELIVERY.valley.label} · {formatPrice(DELIVERY.valley.fee)}
          </dt>
          <dd className="text-slate">{valley}.</dd>
        </div>
        <div>
          <dt className="font-semibold">
            {DELIVERY.outside.label} · {formatPrice(DELIVERY.outside.fee)}
          </dt>
          <dd className="text-slate">{DELIVERY.outside.time}.</dd>
        </div>
      </dl>
      <p className="mt-1 text-[0.9375rem] text-slate">
        Cash on delivery.{" "}
        <Link href="/delivery" className="text-link inline-flex min-h-11 items-center">
          Delivery policy
        </Link>
      </p>
    </div>
  );
}
