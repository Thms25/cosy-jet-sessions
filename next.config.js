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
    ]
  },
}
