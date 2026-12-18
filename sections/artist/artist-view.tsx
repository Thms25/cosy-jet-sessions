'use client'

import Link from 'next/link'

import VideoAccordeon from '@/components/Accordeons/VideoAccordeon'
import SpotifyPlayer from '@/components/spotify/spotify-player'
import { ArtistHero } from '@/components/artist/artist-hero'
import { ArtistPhoto } from '@/components/artist/artist-photo'

type NextArtist = { id: string; name: string; image?: string } | null

export default function ArtistView({ artist, next }: { artist: any; next: NextArtist }) {
  const image = artist.image || artist.videos?.[0]?.image

  return (
    <div className="artist-page">
      <ArtistHero id={artist.id} name={artist.name} image={image} />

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

      {next && (
        <Link
          href={`/artist/${next.id}`}
          className="artist-next"
        >
          <div className="artist-next__text">
            <p className="artist-eyebrow">Next session</p>
              <p className="artist-next__name">{next.name}</p>
            </div>
            <div className="artist-next__photo">
              <ArtistPhoto src={next.image} alt="" />
            </div>
          <span className="artist-next__arrow" aria-hidden>→</span>
        </Link>
      )}
    </div>
  )
}
