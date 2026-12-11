import { merchStores } from '@/lib/tour'
import { Arrow } from './Arrow'
import { Wordmark } from './Wordmark'

/** One band per regional store; a store without a link shows as coming soon. */
export const MerchList = () => (
  <ul className="border-t border-white/20">
    {merchStores.map(({ region, href }) => {
      const content = (
        <>
          <Wordmark text={region} className="w-12 sm:w-20" />
          <span className="text-lg lowercase sm:text-2xl">
            {href ? (
              <>
                shop <Arrow direction="right" />
              </>
            ) : (
              'soon'
            )}
          </span>
        </>
      )
      const row = 'flex items-baseline justify-between px-4 py-4 sm:px-8'

      return (
        <li key={region} className="border-b border-white/20">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${region.toUpperCase()} merch store`}
              className={`${row} transition-colors hover:text-cyan`}
            >
              {content}
            </a>
          ) : (
            <div
              className={`${row} opacity-35`}
              aria-label={`${region.toUpperCase()} merch store, coming soon`}
            >
              {content}
            </div>
          )}
        </li>
      )
    })}
  </ul>
)
