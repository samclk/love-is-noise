import { wide } from './font'

const MESSAGE = 'headline tour · tickets available now'

// Enough copies that half the track is wider than any screen, so sliding it
// left by exactly half loops without a visible seam.
const COPIES = 8

/**
 * A cyan ticker band that scrolls the tour message forever and jumps to the
 * dates when clicked. Holds still for people who ask for reduced motion.
 */
export const Marquee = () => (
  <a
    href="#dates"
    className="relative block overflow-hidden bg-cyan py-2 text-ink sm:py-3"
  >
    <span className="sr-only">{MESSAGE}</span>
    <span
      aria-hidden
      className="flex w-max animate-marquee motion-reduce:animate-none"
    >
      {Array.from({ length: COPIES * 2 }, (_, i) => (
        <span
          key={i}
          className="shrink-0 whitespace-nowrap pr-8 text-sm font-medium uppercase sm:pr-12 sm:text-base"
          style={wide}
        >
          {MESSAGE} ·
        </span>
      ))}
    </span>
  </a>
)
