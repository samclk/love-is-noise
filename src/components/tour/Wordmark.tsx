import { narrow } from './font'

// Glyph advance per character in viewBox units, sized so the full
// "love is noise" spans 1000.
const ADVANCE = 1000 / 13

/**
 * Text in the flyer's "love is noise" style: squeezed narrow, then stretched
 * to twice its height. Drawn as SVG so it scales with its width, which the
 * caller sets through `className`. Shorter text keeps the same letter
 * proportions, so it wants a proportionally narrower width.
 */
export const Wordmark = ({
  text = 'love is noise',
  className = 'w-full'
}: {
  text?: string
  className?: string
}) => {
  const length = Math.round(text.length * ADVANCE)

  return (
    <svg
      viewBox={`-10 0 ${length + 30} 300`}
      className={`block overflow-visible ${className}`}
      role="img"
      aria-label={text}
    >
      <text
        x="0"
        y="148"
        transform="scale(1 2)"
        textLength={length}
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-tour)',
          fontStyle: 'italic',
          fontWeight: 300,
          fontSize: 200,
          letterSpacing: '-0.04em',
          ...narrow
        }}
      >
        {text}
      </text>
    </svg>
  )
}
