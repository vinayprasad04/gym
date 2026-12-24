/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Don't let browsers guess content types.
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // The site must not be embedded in other sites' iframes (clickjacking).
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Send only the origin when leaving the site.
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // The site never needs these browser features.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Always HTTPS for a year once visited.
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
