import { Archivo } from 'next/font/google'

/**
 * Archivo's width axis runs 62 to 125, which covers all three faces on the
 * tour flyer: the tall squeezed wordmark, the plain grotesk and the wide caps.
 * Exposed as `--font-tour`.
 */
export const tourFont = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  style: ['normal', 'italic'],
  variable: '--font-tour'
})

export const wide = { fontVariationSettings: "'wdth' 125" } as const
export const narrow = { fontVariationSettings: "'wdth' 62" } as const
