import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  serverExternalPackages: ['geoip-lite'],
  experimental: {
    agentUpgrade: false,
    serverActions: {
      bodySizeLimit: '6mb'
    }
  },
  outputFileTracingIncludes: {
    '/**': ['./node_modules/geoip-lite/data/**']
  },
  async rewrites() {
    return [
      {
        source: '/favicon.ico',
        destination: '/brand/arkalon-icon-32.svg'
      }
    ]
  }
}

export default nextConfig
