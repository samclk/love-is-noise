// schema.org data for the tour page, so search engines can list the band and
// each show as an event with its venue, date and ticket link.

import { bandDescription, bandName, profiles, siteUrl } from './site'
import { finale, shows, supportAct, tourYear, type Show } from './tour'

const band = {
  '@type': 'MusicGroup',
  '@id': `${siteUrl}/#band`,
  name: bandName,
  url: siteUrl,
  description: bandDescription,
  genre: ['Alternative rock', 'Shoegaze'],
  foundingLocation: { '@type': 'Place', name: 'Leicester, UK' },
  sameAs: profiles
}

// schema.org wants ISO 3166 codes, and the flyer prints the UK as UK.
const countryCode = (country: string) => (country === 'UK' ? 'GB' : country)

/** The flyer's 19_03 as 2027-03-19. */
const isoDate = (date: string) => {
  const [day, month] = date.split('_')
  return `${tourYear}-${month}-${day}`
}

const event = (show: Show) => ({
  '@type': 'MusicEvent',
  name: `${bandName} live in ${show.city}`,
  description: `${bandName} headline ${show.venue}, ${show.city}, with support from ${supportAct}.`,
  startDate: isoDate(show.date),
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  image: `${siteUrl}/img/tour-2027-flyer.jpg`,
  location: {
    '@type': 'MusicVenue',
    name: show.venue,
    address: {
      '@type': 'PostalAddress',
      addressLocality: show.city,
      addressCountry: countryCode(show.country)
    }
  },
  performer: [{ '@id': band['@id'] }, { '@type': 'MusicGroup', name: supportAct }],
  organizer: { '@id': band['@id'] },
  offers: {
    '@type': 'Offer',
    url: show.ticketsHref,
    availability: 'https://schema.org/InStock'
  }
})

export const tourStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [band, ...[...shows, finale].map(event)]
}

/** For a <script type="application/ld+json">, escaped so it cannot close the tag. */
export const jsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, '\\u003c')
