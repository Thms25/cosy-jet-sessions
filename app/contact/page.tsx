import type { Metadata } from 'next'
import ContactView from '@/sections/contact/contact-view'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Questions, partnerships or sponsorships: write to Cosy Jet Sessions. We read every message and reply as soon as we can.',
  alternates: { canonical: '/contact' },
  openGraph: { title: 'Contact | Cosy Jet Sessions', url: '/contact' },
}

export default function Contact() {
  return <ContactView />
}
