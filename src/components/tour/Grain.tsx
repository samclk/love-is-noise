const noise = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`
)

/** Film grain over the whole viewport, for the flyer's print texture. */
export const Grain = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 z-50 opacity-20 mix-blend-overlay"
    style={{ backgroundImage: `url("data:image/svg+xml,${noise}")` }}
  />
)
