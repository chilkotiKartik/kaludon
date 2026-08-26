import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  turbopack: {
    root: path.resolve('.'),
  },
};

export default nextConfig;

