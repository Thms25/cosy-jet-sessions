'use client'

export default function SpotifyPlayer({ artist }) {
  return (
    <iframe
      title={`${artist.name} on Spotify`}
      src={`https://open.spotify.com/embed/artist/${artist.spotify_id}?theme=0`}
      width="100%"
      height="380"
      loading="lazy"
      allow="encrypted-media"
      className="block rounded-xl"
    />
  )
}
