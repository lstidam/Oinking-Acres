import type { NextConfig } from 'next';

// GitHub Pages serves the site under /<repo>/; the deploy workflow sets this. Empty locally.
const basePath = process.env.PAGES_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  env: {
    // Read by src/lib/asset.ts: plain <img> and file links need the base path added by hand
    BASE_PATH: basePath,
    // The farm's date when the site was built: the static HTML sorts events as of this day (EventDates.tsx)
    BUILD_DATE: new Date().toLocaleDateString('en-CA', { timeZone: 'America/Indiana/Indianapolis' }),
  },
  // Dev only: let phones and tablets on the home network load the dev server's scripts (otherwise the nav never hydrates)
  allowedDevOrigins: ['192.168.*.*'],
};

export default nextConfig;
