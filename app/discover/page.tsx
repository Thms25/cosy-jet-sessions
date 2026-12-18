import type { Metadata } from 'next'

// Utils
import { getArtists } from '@/utils/fetchUtils/ArtistFetchUtils'

// Components
import { SearchableArtists } from '@/components/discover/SearchableArtists'

// ----------------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'Discover Artists',
  description:
    'Explore our collection of talented musicians and watch their cosy acoustic live sessions recorded in Brussels.',
  alternates: { canonical: '/discover' },
  openGraph: { title: 'Discover Artists | Cosy Jet Sessions', url: '/discover' },
}

export default async function Discover() {
  const artists = await getArtists()
  return <SearchableArtists artists={artists.filter(a => a.videos?.length)} />
}
