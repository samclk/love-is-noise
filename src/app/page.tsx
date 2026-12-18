import type { Metadata } from 'next'
import Image from 'next/image'
import Youtube from '@/components/Youtube'
import { Grain } from '@/components/tour/Grain'
import { Marquee } from '@/components/tour/Marquee'
import { MerchList } from '@/components/tour/MerchList'
import { ShowList } from '@/components/tour/ShowList'
import { tourFont, wide } from '@/components/tour/font'
import { videoId } from '@/lib/tour'
import { jsonLd, tourStructuredData } from '@/lib/structuredData'

const title = 'Love Is Noise | UK & EU Headline Tour 2027 Tickets'
const description =
  "Love Is Noise tour the UK and Europe in March and April 2027 with Black Coast. 14 dates from Bochum to London's Barfly. Get tickets and merch."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    url: '/',
    title,
    description,
    images: '/img/tour-2027-flyer.jpg'
  }
}

// The 2027 UK & EU headline tour, in the style of its flyer. The door scene
// that preceded it is in git history.
export default function Home() {
  return (
    <div
      className={`${tourFont.variable} relative min-h-dvh bg-ink text-white`}
      style={{ fontFamily: 'var(--font-tour)' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(tourStructuredData) }}
      />
      <Grain />

      {/* The flyer's live photo, pinned behind everything and darkened
          further down so the dates and merch stay readable over it. */}
      <div aria-hidden className="fixed inset-0">
        <Image
          src="/img/tour-2027-live.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-ink/0 via-ink/40 to-ink/80" />
      </div>

      <Marquee />

      <header className="relative px-4 pt-4 sm:px-8 sm:pt-6">
        <h1>
          <Image
            src="/img/love-is-noise-wordmark.png"
            alt="love is noise"
            width={885}
            height={256}
            priority
            sizes="100vw"
            className="h-auto w-full"
          />
        </h1>
        <p className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-lg lowercase sm:text-2xl">
          <span>uk &amp; eu headline tour</span>
          <span>
            support from{' '}
            <span className="font-styled normal-case">Black Coast</span>
          </span>
          <span className="font-medium" style={wide}>
            2027
          </span>
        </p>
      </header>

      <main className="relative">
        <section aria-label="Video" className="mt-6 sm:mt-8">
          <Youtube videoId={videoId} />
        </section>

        <section aria-labelledby="dates" className="mt-16 sm:mt-24">
          <div className="mb-6 flex items-center justify-between px-4 sm:px-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/wire.svg" alt="" className="w-28 sm:w-44" />
            <h2
              id="dates"
              className="text-xs uppercase tracking-[0.25em] opacity-70 sm:text-lg"
            >
              pick a date for tickets
            </h2>
          </div>
          <ShowList />
        </section>

        <section aria-labelledby="merch" className="mt-16 pb-24 sm:mt-24">
          <h2
            id="merch"
            className="mb-4 px-4 text-sm uppercase tracking-[0.3em] opacity-60 sm:px-8"
          >
            merch
          </h2>
          <MerchList />
        </section>
      </main>
    </div>
  )
}
