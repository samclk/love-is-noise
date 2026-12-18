// The 2027 UK & EU headline tour, from the tour's Show Details sheet.

export const tourYear = 2027

export const supportAct = 'Black Coast'

export type Show = {
  /** Day and month as the flyer prints them, e.g. 19_03. */
  date: string
  city: string
  country: string
  venue: string
  ticketsHref: string
}

const show = (
  date: string,
  city: string,
  country: string,
  venue: string
): Show => ({
  date,
  city,
  country,
  venue,
  ticketsHref: `https://lnk.to/LIN2027-${city}`
})

export const shows: Show[] = [
  show('19_03', 'Bochum', 'DE', 'Die Trompete'),
  show('20_03', 'Schweinfurt', 'DE', 'Stattbahnhof'),
  show('21_03', 'Aarau', 'CH', 'KiFF'),
  show('22_03', 'Munich', 'DE', 'Feierwerk'),
  show('24_03', 'Prague', 'CZ', 'Cafe V Lese'),
  show('25_03', 'Berlin', 'DE', 'Mikropol'),
  show('26_03', 'Hamburg', 'DE', 'Betty'),
  show('27_03', 'Breda', 'NL', 'Mezz'),
  show('29_03', 'Bournemouth', 'UK', 'Bear Cave'),
  show('30_03', 'Bristol', 'UK', 'The Exchange'),
  show('31_03', 'Birmingham', 'UK', 'The Flapper'),
  show('01_04', 'Glasgow', 'UK', 'Audio'),
  show('02_04', 'Manchester', 'UK', 'Deaf Institute')
]

/** The last night, which the flyer gives a line of its own. */
export const finale = {
  ...show('03_04', 'London', 'UK', 'Barfly'),
  tagline: 'A night in the capital'
}

export const videoId = 'KThjpBTRK-4'

export type MerchStore = { region: string; href?: string }

/** A store without an href is shown as coming soon. */
export const merchStores: MerchStore[] = [
  { region: 'uk', href: 'https://loveisnoise.bigcartel.com/' },
  { region: 'us', href: 'https://loveisnoise-world.myshopify.com/' },
  {
    region: 'au',
    href: 'https://www.cvltindustries.com/collections/love-is-noise'
  }
]
