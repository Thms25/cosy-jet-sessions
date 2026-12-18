// Utils
import { getArtist, getArtists } from '@/utils/fetchUtils/ArtistFetchUtils'
import { SITE_NAME, SITE_URL } from '@/utils/seo/site'

// Components
import ArtistView from '@/sections/artist/artist-view'
import { notFound } from 'next/navigation'

// Types
import type { Metadata } from 'next'

// --------------------------------------------------------

type ArtistPageProps = {
  params: Promise<{
    artistId: string
  }>
}

interface Artist {
  name: string
  perf_date?: string | Date
  image?: string
  spotify_id?: string
  videos: {
    id: string
    title: string
    image: string
    publishedAt: string
    description?: string
  }[]
}

// Prerender every known artist at build time; new artists render on demand
export async function generateStaticParams() {
  const artists = await getArtists()
  return artists
    .filter(artist => artist.videos?.length)
    .map(artist => ({ artistId: artist.id }))
}

export async function generateMetadata({
  params,
}: ArtistPageProps): Promise<Metadata> {
  const { artistId } = await params
  const artist = (await getArtist(artistId)) as Artist

  if (!artist?.name) {
    return {
      title: 'Artist Not Found',
      robots: { index: false, follow: true },
    }
  }

  const title = `${artist.name} – Live Acoustic Session`
  const description = `Watch ${artist.name}'s intimate acoustic live session${
    artist.videos?.length > 1 ? 's' : ''
  } recorded at ${SITE_NAME} in Brussels, and listen to ${artist.name} on Spotify.`
  const image = artist.image || artist.videos?.[0]?.image
  const url = `/artist/${artistId}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'profile',
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      images: image ? [{ url: image, alt: artist.name }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function Artist({ params }: ArtistPageProps) {
  const { artistId } = await params
  const artistData = (await getArtist(artistId)) as Artist

  if (!artistData?.name || !artistData.videos?.length) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: artistData.name,
    url: `${SITE_URL}/artist/${artistId}`,
    image: artistData.image || undefined,
    sameAs: artistData.spotify_id
      ? [`https://open.spotify.com/artist/${artistData.spotify_id}`]
      : undefined,
    subjectOf: artistData.videos.map(video => ({
      '@type': 'VideoObject',
      name: video.title,
      description: video.description || `${artistData.name} live at ${SITE_NAME}`,
      thumbnailUrl: video.image,
      uploadDate: video.publishedAt,
      embedUrl: `https://www.youtube.com/embed/${video.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${video.id}`,
    })),
  }

  // The next session in the Discover order (wraps around)
  const artists = (await getArtists()).filter(a => a.videos?.length)
  const index = artists.findIndex(a => a.id === artistId)
  const nextArtist = index === -1 ? null : artists[(index + 1) % artists.length]
  const next =
    nextArtist && nextArtist.id !== artistId
      ? { id: nextArtist.id, name: nextArtist.name, image: nextArtist.image }
      : null

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ArtistView artist={{ ...artistData, id: artistId }} next={next} />
    </>
  )
}
