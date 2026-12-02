import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  output: 'standalone',
  distDir: '.next-cache',
  images: {
    domains: ['abundant-diamond-dbc23c137e.media.strapiapp.com'],
  },
};

export default withNextIntl(nextConfig);
