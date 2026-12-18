import type { MetadataRoute } from 'next'
import { getArtists } from '@/utils/fetchUtils/ArtistFetchUtils'
import { SITE_URL } from '@/utils/seo/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/discover`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/contact/apply`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact/partnership`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE_URL}/contact/message`, changeFrequency: 'yearly', priority: 0.4 },
  ]

  let artistRoutes: MetadataRoute.Sitemap = []
  try {
    const artists = await getArtists()
    artistRoutes = artists
      .filter(artist => artist.videos?.length)
      .map(artist => ({
        url: `${SITE_URL}/artist/${artist.id}`,
        lastModified: artist.perf_date ? new Date(artist.perf_date) : undefined,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        images: artist.image ? [artist.image] : undefined,
      }))
  } catch {
    // If the database is unreachable, still serve the static routes
  }

  return [...staticRoutes, ...artistRoutes]
}
