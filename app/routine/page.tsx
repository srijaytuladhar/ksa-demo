import type { Metadata } from "next";
import { Suspense } from "react";
import { RoutineBuilder, RoutineView } from "@/components/routine/routine-builder";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getRoutines } from "@/lib/catalog";

const description = "Choose a concern and get a five-step routine from products in stock, then add it all in one tap.";

export const metadata: Metadata = {
  title: "Routine builder",
  description,
  alternates: { canonical: "/routine" },
  openGraph: { title: "Routine builder", description },
};

export default async function RoutinePage() {
  const routines = await getRoutines();

  return (
    <div className="shell pb-20 pt-1">
      <Breadcrumbs items={[{ name: "Routine builder", href: "/routine" }]} />
      <header className="pb-6 pt-2">
        <h1 className="display text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">Build your routine</h1>
        <p className="mt-1 max-w-xl text-slate">Cleanse, tone, serum, moisturise, protect. {description}</p>
      </header>
      <Suspense fallback={<RoutineView routines={routines} />}>
        <RoutineBuilder routines={routines} />
      </Suspense>
    </div>
  );
}
