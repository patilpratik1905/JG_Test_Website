import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.jigisha.co.in',
      },
      {
        protocol: 'https',
        hostname: '**.jigisha.in',
      },
    ],
  },
  experimental: {
    optimizeCss: false,
    optimizePackageImports: ['@phosphor-icons/react'],
  },
  // Allow Google Fonts in dev
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
