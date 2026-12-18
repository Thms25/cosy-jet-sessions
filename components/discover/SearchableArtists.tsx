'use client'

import { useMemo, useState, ViewTransition } from 'react'
import Link from 'next/link'
import { format } from 'date-fns'
import styles from '@/styles/discover.module.scss'
import { ArtistPhoto } from '@/components/artist/artist-photo'
import { morphOn, setPendingArtist } from '@/utils/artist-transition'

interface Artist {
  id: string
  name: string
  image?: string
  perf_date?: string
  videos?: unknown[]
}

const sessionDate = (date?: string) => {
  const d = date ? new Date(date) : null
  return d && !isNaN(d.getTime()) ? format(d, 'MMMM yyyy') : null
}

export function SearchableArtists({ artists }: { artists: Artist[] }) {
  const [searchTerm, setSearchTerm] = useState('')

  // Some artists exist twice in the database: show each name once
  const unique = useMemo(() => {
    const seen = new Set<string>()
    return artists.filter(a => {
      const key = a.name?.trim().toLowerCase()
      if (!key || seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [artists])

  const query = searchTerm.trim().toLowerCase()
  const filtered = unique.filter(a => a.name.toLowerCase().includes(query))

  return (
    <div className={styles.discover}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Discover artists</h1>
          <p className={styles.lede}>
            {unique.length} artists, each filmed live in our Brussels studio.
          </p>
        </div>

        <label className={styles.search}>
          <span className="sr-only">Search for an artist</span>
          <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" d="M21 21l-5.2-5.2M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search an artist"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </label>
      </header>

      {filtered.length === 0 ? (
        <p className={styles.empty}>No artist matches “{searchTerm}”.</p>
      ) : (
        <ul className={styles.grid}>
          {filtered.map((artist, i) => (
            <li key={artist.id}>
              <ArtistCard artist={artist} priority={i < 3} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ArtistCard({ artist, priority }: { artist: Artist; priority?: boolean }) {
  const date = sessionDate(artist.perf_date)
  return (
    <Link
      href={`/artist/${artist.id}`}
      transitionTypes={['nav-forward']}
      onClick={() =>
        setPendingArtist({ id: artist.id, name: artist.name, image: artist.image })
      }
      className={styles.card}
    >
      <ViewTransition name={`artist-image-${artist.id}`} share={morphOn('morph-photo')} default="none">
        <div className={styles.photo}>
          <ArtistPhoto
            src={artist.image}
            alt={`${artist.name} live at Cosy Jet Sessions`}
            priority={priority}
          />
        </div>
      </ViewTransition>
      <div className={styles.caption}>
        <ViewTransition name={`artist-name-${artist.id}`} share={morphOn('morph')} default="none">
          <h2 className={styles.name}>{artist.name}</h2>
        </ViewTransition>
        {date && <p className={styles.date}>{date}</p>}
      </div>
    </Link>
  )
}
