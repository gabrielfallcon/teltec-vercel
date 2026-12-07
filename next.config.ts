import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig = (phase: string): NextConfig => ({
  output: 'standalone',
  ...(phase === PHASE_DEVELOPMENT_SERVER && { distDir: '.next-dev' }),
  images: {
    domains: ['abundant-diamond-dbc23c137e.media.strapiapp.com'],
  },
});

export default (phase: string) => withNextIntl(nextConfig(phase));
