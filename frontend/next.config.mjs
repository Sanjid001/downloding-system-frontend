import { fileURLToPath } from 'url'

/** @type {import('next').NextConfig} */
const __dirname = fileURLToPath(new URL('.', import.meta.url))
const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || "build_output",
  typescript: {
    ignoreBuildErrors: process.env.NEXT_IGNORE_BUILD_ERRORS === 'true',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8080/:path*',
      },
    ]
  },
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: __dirname,
}

export default nextConfig
