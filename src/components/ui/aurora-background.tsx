/**
 * HeroAurora — a soft, slowly drifting indigo/violet aurora glow.
 * Rendered as an absolutely-positioned layer behind the hero content.
 * Motion is disabled under prefers-reduced-motion (see globals.css).
 */
export function HeroAurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-28 -z-10 h-[460px] overflow-hidden"
    >
      <div className="aurora-blob" />
    </div>
  );
}
