// YouTube thumbnails: hqdefault is 480px with letterbox bars, maxresdefault
// is a clean 1280px 16:9 frame (not every upload has one).
export function hdThumbnail(src?: string) {
  return src?.replace(/\/(hq|mq|sd)default\.jpg/, '/maxresdefault.jpg')
}

// Shared `sizes` so cards and the hero's base layer request the same file
// from the image optimizer (already cached when the hero appears).
export const CARD_SIZES =
  '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
