import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/api/orders',
          destination: 'http://127.0.0.1:8000/api/orders',
        },
        {
          source: '/api/verify',
          destination: 'http://127.0.0.1:8000/api/verify',
        },
        {
          source: '/docs',
          destination: 'http://127.0.0.1:8000/docs',
        },
        {
          source: '/openapi.json',
          destination: 'http://127.0.0.1:8000/openapi.json',
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
