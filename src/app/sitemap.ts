import { MetadataRoute } from 'next'
import { blogPosts } from '@/data/blogPosts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.paletdepo.com'

  // Sabit sayfaların son içerik değişikliği tarihi. Sayfanın metni, başlığı ya da
  // fiyatı değişince ilgili satır elle güncellenir. Her derlemede "bugün" yazılmaz:
  // sürekli değişen tarihe arama motorları güvenmeyi bırakır.
  const lastChanged = {
    home: '2026-12-15',
    hizmetler: '2026-12-15',
    fiyatlar: '2026-12-15',
    iletisim: '2026-12-14',
    rezervasyon: '2026-12-15',
    blog: '2026-12-15',
    bolgeler: '2026-12-15',
    depoKiralama: '2026-12-15',
    esenyurt: '2026-12-15',
    gizlilik: '2026-12-14',
  }

  // Ana sayfalar
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(lastChanged.home),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/hizmetler`,
      lastModified: new Date(lastChanged.hizmetler),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/fiyatlar`,
      lastModified: new Date(lastChanged.fiyatlar),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/iletisim`,
      lastModified: new Date(lastChanged.iletisim),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/rezervasyon`,
      lastModified: new Date(lastChanged.rezervasyon),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(lastChanged.blog),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    },
    // Yeni bölgesel sayfa
    {
      url: `${baseUrl}/bolgeler`,
      lastModified: new Date(lastChanged.bolgeler),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/depo-kiralama`,
      lastModified: new Date(lastChanged.depoKiralama),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/esenyurt-depolama`,
      lastModified: new Date(lastChanged.esenyurt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/gizlilik-politikasi`,
      lastModified: new Date(lastChanged.gizlilik),
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    },
  ]

  // Blog sayfaları
  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }))

  return [...staticPages, ...blogPages]
}