import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  productionBrowserSourceMaps: true,
  experimental: {
    optimizePackageImports: ['lucide-react'],
    // Required because each language has its own root layout.
    globalNotFound: true,
  },
  turbopack: {
    resolveAlias: {
      'next/dist/build/polyfills/polyfill-module': './lib/empty-polyfill.js',
      'next/dist/build/polyfills/polyfill-module.js': './lib/empty-polyfill.js',
    },
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias['next/dist/build/polyfills/polyfill-module'] = path.resolve(__dirname, 'lib/empty-polyfill.js')
      config.resolve.alias['next/dist/build/polyfills/polyfill-module.js'] = path.resolve(__dirname, 'lib/empty-polyfill.js')
    }
    return config
  },
  images: {
    // unoptimized: true, // Optimización activada para Vercel
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.google-analytics.com https://www.google-analytics.com https://r2.leadsy.ai https://assets.calendly.com https://calendly.com https://cal.eu https://www.cal.eu https://ddwl4m2hdecbv.cloudfront.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https: http:",
              "font-src 'self' https://fonts.gstatic.com",
              "connect-src 'self' https://*.google-analytics.com https://www.google-analytics.com https://www.googletagmanager.com https://r2.leadsy.ai https://calendly.com https://cal.eu https://www.cal.eu https://api.resend.com https://*.instantly.ai",
              "frame-src https://www.youtube.com https://calendly.com https://assets.calendly.com https://cal.eu https://www.cal.eu https://app.eu.cal.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ]
  },
  async redirects() {
    return [
      {
        // Merged into the single AI cost guide.
        source: '/blog/cuanto-cuesta-automatizar-negocio-pequeno',
        destination: '/blog/cuanto-cuesta-implementar-inteligencia-artificial-pyme-precios',
        permanent: true,
      },
      {
        // The paid consultation was retired: its pages land on the home and the
        // article that only sold it lands on the general cost guide.
        source: '/consultoria-ia-pymes',
        destination: '/',
        permanent: true,
      },
      {
        source: '/en/ai-consulting-smes',
        destination: '/en',
        permanent: true,
      },
      {
        source: '/blog/auditoria-tecnica-ia-empresas-como-implantar-ia',
        destination: '/blog/cuanto-cuesta-implementar-inteligencia-artificial-pyme-precios',
        permanent: true,
      },
      {
        source: '/contacto',
        destination: '/#contacto',
        permanent: true,
      },
      {
        // The sector pages were removed: templated city pages with no internal
        // links and almost no impressions. Their URLs land on the home.
        source: '/sectores',
        destination: '/',
        permanent: true,
      },
      {
        source: '/sectores/:path*',
        destination: '/',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
