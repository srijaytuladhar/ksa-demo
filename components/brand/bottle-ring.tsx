import type { SVGProps } from "react";

/** The ring of bottle silhouettes that circles the KSA logo. */
const SHAPES = [
  // dropper
  "M-1.8-10.5a1.8 2.2 0 0 1 3.6 0V-6h.8v3h1.2a1.2 1.2 0 0 1 1.2 1.2V9.5A1.5 1.5 0 0 1 3.500 11h-7A1.5 1.5 0 0 1-5 9.500V-1.800A1.200 1.200 0 0 1-3.800-3h1.200v-3h.800Z",
  // pump
  "M-1-11h6v2H1v3h1v2.500h.5A2 2 0 0 1 4.500-1.500V9.500A1.500 1.500 0 0 1 3 11h-6a1.500 1.500 0 0 1-1.500-1.500v-11a2 2 0 0 1 2-2H-2V-6h1v-3h0Z",
  // jar
  "M-6.500-1h13v3.500h-13ZM-6 3.500H6V9a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2Z",
  // tube
  "M-5-11H5L3.500 7h-7ZM-3.500 8h7v3h-7Z",
];

interface Props extends SVGProps<SVGSVGElement> {
  count?: number;
}

export function BottleRing({ count = 44, ...props }: Props) {
  return (
    <svg viewBox="0 0 400 400" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <defs>
        {SHAPES.map((d, i) => (
          <path key={i} id={`bottle-${count}-${i}`} d={d} />
        ))}
      </defs>
      {Array.from({ length: count }, (_, i) => (
        <use
          key={i}
          href={`#bottle-${count}-${i % SHAPES.length}`}
          transform={`rotate(${((i * 360) / count).toFixed(2)} 200 200) translate(200 14)`}
        />
      ))}
    </svg>
  );
}

export function Loader({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" className="flex flex-col items-center gap-3 py-12 text-navy">
      <BottleRing count={16} className="anim-loader size-16" />
      <span className="text-sm text-slate">{label}</span>
    </div>
  );
}
