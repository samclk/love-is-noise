import { finale, shows } from '@/lib/tour'
import { Arrow } from './Arrow'
import { wide } from './font'

const label = (city: string, date: string) =>
  `Tickets for ${city}, ${date.replace('_', '/')}`

/** One full-width row per show, each linking to its own ticket page. */
export const ShowList = () => (
  <ol className="border-t border-white/20">
    {shows.map((show) => (
      <li key={show.date}>
        <a
          href={show.ticketsHref}
          target="_blank"
          rel="noreferrer"
          aria-label={label(show.city, show.date)}
          className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-4 border-b border-white/20 px-4 py-3 transition-colors hover:bg-white hover:text-ink sm:gap-10 sm:px-8 sm:py-4"
        >
          <span className="w-16 text-lg tabular-nums sm:w-28 sm:text-3xl">
            {show.date}
          </span>
          <span>
            <span className="block truncate text-2xl uppercase leading-none [font-variation-settings:'wdth'_100] sm:text-6xl sm:[font-variation-settings:'wdth'_125] lg:text-7xl">
              {show.city}
            </span>
            <span className="mt-1 block text-xs uppercase tracking-[0.2em] opacity-60 sm:mt-2 sm:text-sm">
              {show.venue}
            </span>
          </span>
          <span className="whitespace-nowrap text-base sm:text-2xl">
            {show.country}{' '}
            <Arrow
              direction="up-right"
              className="opacity-60 group-hover:opacity-100"
            />
          </span>
        </a>
      </li>
    ))}
    <li>
      <a
        href={finale.ticketsHref}
        target="_blank"
        rel="noreferrer"
        aria-label={label(finale.city, finale.date)}
        className="group block border-b border-white/20 px-4 py-8 text-cyan transition-colors hover:bg-cyan hover:text-ink sm:px-8 sm:py-12"
      >
        <span className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 sm:gap-10">
          <span className="w-16 text-lg tabular-nums sm:w-28 sm:text-3xl">
            {finale.date}
          </span>
          <span>
            <span
              className="block text-5xl uppercase leading-none sm:text-8xl lg:text-9xl"
              style={wide}
            >
              {finale.city}
            </span>
            <span className="mt-2 block text-xs uppercase tracking-[0.2em] opacity-70 sm:text-sm">
              {finale.venue} <Arrow direction="up-right" />
            </span>
          </span>
        </span>
        <span
          aria-hidden
          className="mt-4 block whitespace-nowrap text-right text-lg uppercase leading-[0.55] sm:text-3xl"
          style={wide}
        >
          <span className="block">{finale.tagline}</span>
          <span className="block">{finale.tagline}</span>
          <span className="block">{finale.tagline}</span>
        </span>
        <span className="sr-only">{finale.tagline}</span>
      </a>
    </li>
  </ol>
)
