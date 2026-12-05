import type { NextConfig } from 'next';

const config: NextConfig = {
  // Static export: served as plain assets by Cloudflare Workers, no server needed.
  output: 'export',
  transpilePackages: ['@prismojs/react', 'three'],
};

export default config;
