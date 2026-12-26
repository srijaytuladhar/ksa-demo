/**
 * The flowing wave from the logo, used as the edge between sections. The fill takes the
 * text colour (the section it leads into); two fine lines echo the blue and silver strokes.
 */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 96"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none block h-10 w-full sm:h-16 lg:h-24 ${className}`}
    >
      <path
        d="M0 34C220 92 470 96 720 62S1220-4 1440 26"
        fill="none"
        stroke="var(--color-wave)"
        strokeWidth="3"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 46C240 90 480 90 725 70S1210 12 1440 40"
        fill="none"
        stroke="var(--color-silver)"
        strokeWidth="1.500"
        vectorEffect="non-scaling-stroke"
      />
      <path d="M0 56C260 104 500 92 740 76S1200 30 1440 56V97H0Z" fill="currentColor" />
    </svg>
  );
}
