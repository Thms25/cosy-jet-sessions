/** @type {import('next').NextConfig} */

module.exports = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  devIndicators: false,
  async redirects() {
    return [
      // /artist was a duplicate of /discover: consolidate to a single URL
      { source: '/artist', destination: '/discover', permanent: true },
      { source: '/about', destination: '/', permanent: true },
      // The three contact pages are now one page
      { source: '/contact/message', destination: '/contact', permanent: true },
      { source: '/contact/partnership', destination: '/contact?topic=partnership', permanent: true },
      // Session applications are paused: not permanent, so the URL can return
      { source: '/contact/apply', destination: '/contact', permanent: false },
    ]
  },
}
