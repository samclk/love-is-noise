import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/epk`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/sign-up`, changeFrequency: 'yearly', priority: 0.3 }
  ]
}
