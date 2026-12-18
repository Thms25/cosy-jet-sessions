'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArtistPhoto } from './artist-photo'

type Props = { id: string; name: string; image?: string }

// HD frames already shown this visit appear at once on a return visit
const loadedHd = new Set<string>()

export function ArtistHero({ id, name, image }: Props) {
  const [hdLoaded, setHdLoaded] = useState(() => loadedHd.has(id))

  return (
    <header className="artist-hero">
      <div className="artist-hero__media">
        {/* Same file as the Discover card (cached), sharpened by the HD layer */}
        <ArtistPhoto src={image} alt="" />
        <div className={`artist-hero__hd ${hdLoaded ? 'is-loaded' : ''}`}>
          <ArtistPhoto
            priority
            src={image}
            alt={`${name} live at Cosy Jet Sessions`}
            sizes="(min-width: 1440px) 1280px, 100vw"
            onLoad={() => {
              loadedHd.add(id)
              setHdLoaded(true)
            }}
          />
        </div>
        <div className="artist-hero__shade" aria-hidden />
      </div>
      <Link href="/discover" className="artist-hero__back">
        <span aria-hidden>←</span> All artists
      </Link>
      <h1 className="artist-hero__name">{name}</h1>
    </header>
  )
}
