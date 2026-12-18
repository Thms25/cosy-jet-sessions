// Hands the clicked artist's name and photo to the artist route's loading
// state, so the shared-element morph has a target even before the page data
// arrives (dev mode, slow networks, pages that were not prefetched).

export type PendingArtist = { id: string; name: string; image?: string }

let pending: PendingArtist | null = null

export function setPendingArtist(artist: PendingArtist) {
  pending = artist
}

export function getPendingArtist(id: string): PendingArtist | null {
  return pending?.id === id ? pending : null
}

// YouTube thumbnails: hqdefault is 480px with letterbox bars, maxresdefault
// is a clean 1280px 16:9 frame (not every upload has one).
export function hdThumbnail(src?: string) {
  return src?.replace(/\/(hq|mq|sd)default\.jpg/, '/maxresdefault.jpg')
}

// Shared `sizes` so the card, the next-session link and the hero's base
// layer request the same file from the image optimizer (already cached).
export const CARD_SIZES =
  '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'

// Morph only on real navigations (links tagged nav-forward / nav-back). The
// loading state -> page reveal swaps in place, so the hero never re-animates.
export const morphOn = (cls: string) => ({
  'nav-forward': cls,
  'nav-back': cls,
  default: 'none',
})
