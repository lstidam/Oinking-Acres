import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  // Dev only: let phones and tablets on the home network load the dev server's scripts (otherwise the nav never hydrates)
  allowedDevOrigins: ['192.168.*.*'],
};

export default nextConfig;
