import type { Metadata } from 'next'

// Components
import Homeview from '../sections/home/home-view'

// ---------------------------------------------------------------------

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  const content = {
    slogan: 'Selected With Care',
    description:
      'Cosy Jet Sessions is the Brussels platform for discovering unique live performances in an intimate, cosy setting.',
  }
  return <Homeview content={content} />
}
