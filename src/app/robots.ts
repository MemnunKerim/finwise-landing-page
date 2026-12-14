import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // /_next/ yasaklanmaz: stil, betik, yazı tipi ve görseller oradan gelir;
      // yasaklanınca Googlebot sayfayı stilsiz işler.
      disallow: ['/api/', '/admin/'],
    },
    sitemap: 'https://www.paletdepo.com/sitemap.xml',
  }
}