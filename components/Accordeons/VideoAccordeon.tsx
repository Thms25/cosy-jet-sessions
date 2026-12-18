'use client'

// Hooks
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

// Components
import YoutubeVideo from '@/components/videos/YoutubeVideo'

// --------------------------------------------------------

// YouTube descriptions carry channel boilerplate ("Don't forget to like…",
// links, hashtags, the weekly schedule). Keep only the paragraphs that talk
// about the artist and the song.
const BOILERPLATE =
  /welcome to cosy jet|don'?t forget|like & share|subscribe|go-to source|join us every|follow (us|the artist)|https?:\/\/|www\.|bit\.ly|⇒|discover all|credits|performed by|written by|produced by|#\w|@\w|instagram|tiktok|spotify|stream /i

export function sessionNotes(description = '') {
  return description
    .split(/\n\s*\n/)
    .map(p => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(p => p.length > 40 && !BOILERPLATE.test(p))
    .slice(0, 2)
}

const label = (title: string) =>
  /cover by|\(cover|cover\)/i.test(title) || title.includes('(')
    ? 'Cover'
    : 'Original'

export default function VideoAccordeon({ videos, artistName = '' }) {
  const [selected, setSelected] = useState(0)
  const video = videos[selected]
  const notes = sessionNotes(video?.description)

  return (
    <section>
      {videos.length > 1 && (
        <div className="flex gap-6 mb-5" role="tablist">
          {videos.map((v, index) => (
            <button
              key={v.id}
              role="tab"
              aria-selected={selected === index}
              onClick={() => setSelected(index)}
              className={`relative pb-1.5 font-subtitle text-sm tracking-wide transition-colors ${
                selected === index
                  ? 'text-cjsBrown'
                  : 'text-cjsBrown/50 hover:text-cjsBrown'
              }`}
            >
              {label(v.title)}
              {selected === index && (
                <motion.span
                  layoutId="artist-video-tab"
                  className="absolute bottom-0 left-0 right-0 h-px bg-cjsBrown"
                />
              )}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={video.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="artist-video">
            <YoutubeVideo videoId={video.id} height="100%" />
          </div>

          <div className="artist-notes">
            <h2 className="artist-notes__title">{video.title.split('|')[0].trim()}</h2>
            {notes.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <a
              className="artist-notes__link"
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noreferrer"
            >
              Watch {artistName ? `${artistName}'s session` : 'the session'} on YouTube
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
