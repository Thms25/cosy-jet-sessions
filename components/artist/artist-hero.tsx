'use client'

import { useState, ViewTransition } from 'react'
import Link from 'next/link'
import { ArtistPhoto } from './artist-photo'
import { morphOn } from '@/utils/artist-transition'

type Props = { id: string; name: string; image?: string }

// HD frames already shown this visit: a remounted hero (loading state →
// page) shows them at once instead of fading them in again.
const loadedHd = new Set<string>()

// Shared by the artist page and its loading state: the same view-transition
// names on both, so the Discover card morphs into whichever renders first.
export function ArtistHero({ id, name, image }: Props) {
  const [hdLoaded, setHdLoaded] = useState(() => loadedHd.has(id))

  return (
    <header className="artist-hero">
      <ViewTransition name={`artist-image-${id}`} share={morphOn('morph-photo')} default="none">
        <div className="artist-hero__media">
          {/* Same file as the Discover card (cached), sharpened by the HD layer */}
          <ArtistPhoto src={image} alt="" />
          <div className={`artist-hero__hd ${hdLoaded ? 'is-loaded' : ''}`}>
            <ArtistPhoto
              priority
              onLoad={() => {
                loadedHd.add(id)
                setHdLoaded(true)
              }}
              src={image}
              alt={`${name} live at Cosy Jet Sessions`}
              sizes="(min-width: 1440px) 1280px, 100vw"
            />
          </div>
          {/* Inside the morphing layer so the shade travels with the photo */}
          <div className="artist-hero__shade" aria-hidden />
        </div>
      </ViewTransition>
      <Link
        href="/discover"
        transitionTypes={['nav-back']}
        className="artist-hero__back"
      >
        <span aria-hidden>←</span> All artists
      </Link>
      <ViewTransition name={`artist-name-${id}`} share={morphOn('morph')} default="none">
        <h1 className="artist-hero__name">{name}</h1>
      </ViewTransition>
    </header>
  )
}
