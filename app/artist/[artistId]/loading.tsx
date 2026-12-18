'use client'

import { usePathname } from 'next/navigation'
import { ArtistHero } from '@/components/artist/artist-hero'
import { getPendingArtist } from '@/utils/artist-transition'
import Loading from '@/app/loading'

export default function ArtistLoading() {
  const id = usePathname()?.split('/').pop() ?? ''
  const artist = getPendingArtist(id)

  // Opened directly (no card clicked): the site-wide loading screen
  if (!artist) return <Loading />

  return (
    <div className="artist-page">
      <ArtistHero {...artist} />
      <div className="artist-skeleton" aria-hidden>
        <div />
        <div />
      </div>
    </div>
  )
}
