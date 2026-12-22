import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/plis-help',
        destination: 'https://hstb.givecloud.co/product/Donate/help-save-lives',
        // permanent: false is a 307 in this Next.js version, and it cannot be
        // combined with statusCode. 302 is the temporary redirect this path needs.
        statusCode: 302,
      },
      {
        source: '/hi',
        destination: 'https://open.spotify.com/track/5ZAMlvo6ZUjVRZOGu2bJib?si=27171d2b8a474d97',
        statusCode: 302,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          }
        ],
      },
    ];
  },
};

export default nextConfig;
