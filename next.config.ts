import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;

module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/4d/:path*',
        destination: 'http://localhost:8034/rest/:path*'
      }
    ]
  }
}