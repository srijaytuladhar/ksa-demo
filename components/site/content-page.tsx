import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export function ContentPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className="shell pb-20 pt-1">
      <Breadcrumbs items={[{ name: title, href: path }]} />
      <article className="mx-auto max-w-2xl pt-4">
        <h1 className="display text-[clamp(2.5rem,2rem+2.5vw,3.75rem)]">{title}</h1>
        {intro && <p className="mt-3 text-xl leading-relaxed">{intro}</p>}
        <div className="prose mt-6">{children}</div>
      </article>
    </div>
  );
}
