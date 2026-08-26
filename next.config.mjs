import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  experimental: {
    turbo: {
      root: path.resolve('.'),
    },
  },
  turbo: {
    root: path.resolve('.'),
  },
};

export default nextConfig;
