/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'paletdepo.com',
          },
        ],
        destination: 'https://www.paletdepo.com/:path*',
        permanent: true,
      },
      // paletdepo.com.tr aynı siteyi ikinci adres olarak sunmasın:
      // arama motorları tek adres görsün, formlar izinli alan adından gitsin.
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'paletdepo.com.tr',
          },
        ],
        destination: 'https://www.paletdepo.com/:path*',
        permanent: true,
      },
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.paletdepo.com.tr',
          },
        ],
        destination: 'https://www.paletdepo.com/:path*',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        // Tüm rotalar için güvenlik başlıkları
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload'
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin'
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin'
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp'
          }
        ],
      },
      {
        // CSP başlığı - daha esnek ayarlar
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdnjs.cloudflare.com https://*.googletagmanager.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              // GA4 ölçümü analytics.google.com ve bölgesel google-analytics.com
              // adreslerine gönderir; yalnız www.google-analytics.com'a izin verilince
              // sayfa görüntülemeleri engelleniyordu. "*." kalıbı alan adının kendisini
              // kapsamadığı için analytics.google.com ayrıca yazılı.
              "connect-src 'self' https://memnun-depo-wms-44cdac35fae8.herokuapp.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.googletagmanager.com",
              "media-src 'self'",
              "object-src 'none'",
              "frame-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
              "upgrade-insecure-requests"
            ].join('; ')
          }
        ],
      },
    ]
  },
};

export default nextConfig;