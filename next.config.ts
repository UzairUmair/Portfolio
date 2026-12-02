import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    return process.env.VERCEL_ENV === 'preview'
      ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }]
      : [];
  },
  // Retired case studies keep resolving for old links and search results.
  async redirects() {
    return ['my-blog-app', 'notes-app'].map(slug => ({ source: '/work/' + slug, destination: '/work', permanent: false }));
  },
};
export default config;
