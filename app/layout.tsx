// Styles
import '../styles/globals.scss'

// Components
import Navbar from '../components/layouts/Nav/Navbar'
import Footer from '../components/layouts/Footer'
import { Suspense } from 'react'

// Types
import type { Metadata, Viewport } from 'next'

// SEO
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from '@/utils/seo/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Intimate Acoustic Live Sessions in Brussels`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'Cosy Jet Sessions',
    'acoustic sessions',
    'live sessions',
    'live music',
    'Brussels',
    'Bruxelles',
    'emerging artists',
    'singer-songwriter',
    'music videos',
  ],
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: '/',
    locale: 'en_US',
    images: [
      {
        url: '/images/cjs-banner.png',
        width: 1710,
        height: 751,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ['/images/cjs-banner.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  icons: {
    icon: '/images/cjsIcon.png',
    apple: '/images/cjsIcon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#eae5dc',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/cjsLogo.png`,
  email: 'contact@cosyjetsessions.com',
  sameAs: SOCIAL_LINKS,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Brussels',
    addressCountry: 'BE',
  },
}

type Props = {
  children: React.ReactNode
}

export default function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Suspense
          fallback={
            <div className="h-[88px] w-full bg-cjsWhite/80 fixed top-0 z-10" />
          }
        >
          <Navbar />
        </Suspense>
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
