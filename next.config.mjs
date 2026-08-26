import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  experimental: {
    turbopack: {
      root: path.resolve('.'),
    },
  },
  turbopack: {
    root: path.resolve('.'),
  },
};

export default nextConfig;


