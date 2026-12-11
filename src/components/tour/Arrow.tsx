// Drawn rather than typed: iOS renders ↗ as a colour emoji.
const paths = {
  'up-right': 'M7 17 17 7M8 7h9v9',
  right: 'M4 12h16M13 5l7 7-7 7'
}

/** A thin arrow sized to the surrounding text, in its colour. */
export const Arrow = ({
  direction,
  className = ''
}: {
  direction: keyof typeof paths
  className?: string
}) => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    className={`inline-block h-[0.9em] w-[0.9em] align-[-0.05em] ${className}`}
  >
    <path d={paths[direction]} />
  </svg>
)
