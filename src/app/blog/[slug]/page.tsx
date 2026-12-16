import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogPosts";
import { getBlogPost, ProcessedBlogSection } from "@/lib/blog";
//import BlogImageSection from "@/components/BlogImageSection";
import { remark } from 'remark';
import html from 'remark-html';
import Image from 'next/image';
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import Breadcrumb from "@/components/Breadcrumb";
import { siteDetails } from "@/data/siteDetails";
import { defaultShareImage, shareLocale } from "@/lib/seo";
import { blogImageSizes } from "@/data/blogImageSizes";

interface Props {
  params: { slug: string };
}

const primaryButton =
  "bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition";
const secondaryButton =
  "bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition";

/* export için gereken statik paramlar */
export const generateStaticParams = () =>
  blogPosts.map((p) => ({ slug: p.slug }));

/* Listede olmayan yazı adresi doğrudan 404 sayfasına düşer */
export const dynamicParams = false;

/* "2025-05-20" -> "2025-05-20T00:00:00+03:00" (Türkiye saati) */
const isoDate = (date: string) => (/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00+03:00` : date);

/* Yazı gövdesindeki kelime sayısı (biçim işaretleri, liste numaraları ve görsel satırları sayılmaz) */
const countWords = (markdown: string) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*\d+\.\s+/gm, "")
    .replace(/[#*_`>|]/g, " ")
    .split(/\s+/)
    .filter((word) => /[0-9A-Za-zÀ-ɏ]/.test(word)).length;

/* Paylaşım görseli: public/images/og/blog-<kısa ad>.jpg (1200×630).
   Yeni yazı eklenince aynı adla bir görsel konmalı; yoksa paylaşımda görsel çıkmaz. */
const shareImagePath = (slug: string) => `/images/og/blog-${slug}.jpg`;

export async function generateMetadata({ params }: Props) {
  const post = await getBlogPost(params.slug);
  
  if (!post) {
    return {
      title: "Blog Detay – PaletDepo",
      description: "PaletDepo blog yazısı",
    };
  }

  const blogImageUrl = shareImagePath(post.slug);

  return {
    title: `${post.title} – PaletDepo Blog`,
    description: post.excerpt,
    keywords: `palet depolama, lojistik, ${post.title.toLowerCase()}, depo yönetimi, istanbul depo`,
    authors: [{ name: "PaletDepo Ekibi" }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} – PaletDepo`,
      description: post.excerpt,
      url: `https://www.paletdepo.com/blog/${post.slug}`,
      siteName: siteDetails.siteName,
      locale: shareLocale,
      type: 'article',
      publishedTime: isoDate(post.date),
      modifiedTime: isoDate(post.updated),
      authors: ['PaletDepo Ekibi'],
      images: [
        {
          url: `https://www.paletdepo.com${blogImageUrl}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} – PaletDepo`,
      description: post.excerpt,
      images: [`https://www.paletdepo.com${blogImageUrl}`],
    },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = await getBlogPost(params.slug);
  
  if (!post) return notFound();

  // Blog için JSON-LD Schema
  const blogImageUrl = shareImagePath(post.slug);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": [
      `https://www.paletdepo.com${blogImageUrl}`,
      `https://www.paletdepo.com${defaultShareImage.url}`
    ],
    "datePublished": isoDate(post.date),
    "dateModified": isoDate(post.updated),
    "author": {
      "@type": "Organization",
      "name": "PaletDepo",
      "url": "https://www.paletdepo.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "PaletDepo - Memnun Depo Nakliyat Lojistik",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.paletdepo.com/images/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.paletdepo.com/blog/${post.slug}`
    },
    "url": `https://www.paletdepo.com/blog/${post.slug}`,
    "articleSection": "Lojistik ve Depolama",
    "keywords": `palet depolama, lojistik, ${post.title.toLowerCase()}, depo yönetimi, istanbul depo`,
    "wordCount": countWords(post.sections.filter(s => s.type === 'content').map(s => s.content).join(' ')),
    "inLanguage": "tr-TR"
  };

  // Yazı içi görseller: ölçüsü yazılır (tarayıcı yer ayırır, sayfa zıplamaz) ve görünene kadar yüklenmez.
  const withImageAttributes = (htmlText: string) =>
    htmlText.replace(/<img src="([^"]+)"/g, (tag: string, src: string) => {
      let key = src;
      try {
        key = decodeURI(src);
      } catch {
        // adres çözülemezse olduğu gibi aranır
      }
      const size = blogImageSizes[key];
      const dimensions = size ? ` width="${size[0]}" height="${size[1]}"` : "";
      return `${tag}${dimensions} loading="lazy" decoding="async"`;
    });

  // Function to convert markdown to HTML
  const markdownToHtml = async (content: string) => {
    const processedContent = await remark()
      .use(html, { sanitize: false })
      .process(content);
    return withImageAttributes(processedContent.toString());
  };

  // Process all content sections
  const processedSections: ProcessedBlogSection[] = await Promise.all(
    post.sections.map(async (section, index) => {
      if (section.type === 'content') {
        const contentHtml = await markdownToHtml(section.content);
        return { ...section, processedContent: contentHtml, index };
      }
      return { ...section, index };
    })
  );

  const breadcrumbItems = [
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}`, current: true }
  ];

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-4">
      {/* JSON-LD Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      
      {/* Breadcrumb */}
      <div className="mb-8">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      
      <article>
        {/* Header */}
        <div className="mb-12 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">{post.title}</h1>
          <p className="text-sm text-gray-500 mb-8">
            {new Date(post.date).toLocaleDateString("tr-TR")}
          </p>
        </div>
        
        {/* Hero Image */}
        <div className="mb-16 max-w-5xl mx-auto">
          <Image
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            width={1200}
            height={600}
            quality={90}
            priority
            className="w-full h-64 lg:h-96 object-cover rounded-xl shadow-lg"
          />
        </div>
        
        {/* Yazı gövdesi: tek sütun, okunur satır uzunluğu */}
        <div className="max-w-3xl mx-auto">
          <div style={{ overflowWrap: 'break-word' }}>
            {processedSections.map((section) => {
              if (section.type === 'content') {
                return (
                  <div 
                    key={section.index}
                    className="prose prose-lg prose-blue max-w-none mb-8 lg:mb-12 prose-img:mx-auto prose-headings:text-gray-900 prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-p:text-gray-800 prose-strong:text-gray-900 prose-ul:text-gray-800 prose-ol:text-gray-800 prose-code:bg-gray-800 prose-code:text-white prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-800 prose-pre:text-white prose-pre:overflow-x-auto prose-pre:whitespace-pre-wrap"
                    style={{ overflowWrap: 'break-word' }}
                    dangerouslySetInnerHTML={{ __html: section.processedContent || '' }}
                  />
                );
              } else if (section.type === 'image') {
                return (
                  <div 
                    key={section.index}
                    className="mb-8 lg:mb-12"
                  >
                    <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-4"></div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      </article>

      {/* Yazı sonu: palet depolama sayfalarına geçiş (her yazıda aynı) */}
      <section className="mt-16 bg-hero-background rounded-xl p-8 text-center">
        <SectionTitle>
          <h2 className="mb-4">Paletleriniz İçin Yer Ayırtın</h2>
        </SectionTitle>
        <p className="text-foreground-accent max-w-2xl mx-auto mb-6">
          Esenyurt&apos;taki depomuzda paletli kuru yük depoluyoruz; ücret palet başına ve günlük hesaplanır.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/rezervasyon" className={primaryButton}>
            Rezervasyon Yap
          </Link>
          <Link href="/fiyatlar" className={secondaryButton}>
            Palet Depolama Fiyatları
          </Link>
          <Link href="/hizmetler" className={secondaryButton}>
            Lojistik Depolama Hizmeti
          </Link>
        </div>
      </section>
    </div>
  );
}
