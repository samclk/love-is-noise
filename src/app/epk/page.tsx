import type { Metadata } from 'next'
import { Epk } from './Epk'

const description =
  'Press kit for Love Is Noise: biography, discography, press quotes, streaming stats, photos and contacts for management, booking and PR.'

export const metadata: Metadata = {
  title: 'Electronic Press Kit',
  description,
  alternates: { canonical: '/epk' },
  openGraph: {
    url: '/epk',
    title: 'Electronic Press Kit | Love Is Noise',
    description,
    images: '/img/epk/page-header.jpg'
  }
}

export default function EpkPage() {
  return <Epk />
}
