'use client'

import { useState } from 'react'
import Image from 'next/image'
import { CARD_SIZES, hdThumbnail } from '@/utils/artist-transition'

type Props = {
  src?: string
  alt: string
  sizes?: string
  priority?: boolean
  className?: string
  onLoad?: () => void
}

// A YouTube thumbnail at its clean HD frame, falling back to the original.
export function ArtistPhoto({
  src,
  alt,
  sizes = CARD_SIZES,
  priority,
  className = '',
  onLoad,
}: Props) {
  const [current, setCurrent] = useState(hdThumbnail(src))
  if (!current) return null
  return (
    <Image
      fill
      src={current}
      alt={alt}
      sizes={sizes}
      priority={priority}
      onLoad={onLoad}
      onError={() => current !== src && setCurrent(src)}
      className={`object-cover ${className}`}
    />
  )
}
