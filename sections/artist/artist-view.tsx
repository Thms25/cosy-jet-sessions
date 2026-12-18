'use client'

import { ViewTransition } from 'react'
import Link from 'next/link'

import VideoAccordeon from '@/components/Accordeons/VideoAccordeon'
import SpotifyPlayer from '@/components/spotify/spotify-player'
import { ArtistHero } from '@/components/artist/artist-hero'
import { ArtistPhoto } from '@/components/artist/artist-photo'
import { morphOn, setPendingArtist } from '@/utils/artist-transition'

type NextArtist = { id: string; name: string; image?: string } | null

export default function ArtistView({ artist, next }: { artist: any; next: NextArtist }) {
  const image = artist.image || artist.videos?.[0]?.image

  return (
    <div className="artist-page">
      <ArtistHero id={artist.id} name={artist.name} image={image} />

      <ViewTransition enter="slide-up" default="none">
        <div className="artist-body">
          <div className="artist-body__main">
            <VideoAccordeon videos={artist.videos} artistName={artist.name} />
          </div>

          {artist.spotify_id && (
            <aside className="artist-body__side">
              <div className="artist-listen">
                <p className="artist-eyebrow">Listen</p>
                <h2 className="artist-listen__title">{artist.name} on Spotify</h2>
                <SpotifyPlayer artist={artist} />
              </div>
            </aside>
          )}
        </div>
      </ViewTransition>

      {next && (
        <Link
          href={`/artist/${next.id}`}
          transitionTypes={['nav-forward']}
          onClick={() => setPendingArtist(next)}
          className="artist-next"
        >
          <div className="artist-next__text">
            <p className="artist-eyebrow">Next session</p>
            <ViewTransition name={`artist-name-${next.id}`} share={morphOn('morph')} default="none">
              <p className="artist-next__name">{next.name}</p>
            </ViewTransition>
          </div>
          <ViewTransition name={`artist-image-${next.id}`} share={morphOn('morph-photo')} default="none">
            <div className="artist-next__photo">
              <ArtistPhoto src={next.image} alt="" />
            </div>
          </ViewTransition>
          <span className="artist-next__arrow" aria-hidden>→</span>
        </Link>
      )}
    </div>
  )
}
