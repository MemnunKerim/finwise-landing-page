import type { Metadata } from "next";
import { siteDetails } from "@/data/siteDetails";

// Paylaşım (WhatsApp, LinkedIn vb.) görseli: 1200×630 JPG.
// WebP'yi her uygulama göstermediği için ayrı bir JPG kopyası kullanılır.
export const defaultShareImage = {
  url: "/images/og/paletdepo.jpg",
  width: 1200,
  height: 630,
  alt: `${siteDetails.siteName} - Palet Depolama Hizmetleri`,
};

export const shareLocale = "tr_TR";

interface PageMetadataInput {
  /** Sekme ve arama sonucu başlığı */
  title: string;
  /** Arama sonucu açıklaması (120–155 karakter önerilir) */
  description: string;
  /** Sayfanın yolu, "/" ile başlar (ör. "/fiyatlar") */
  path: string;
  keywords?: string;
  image?: { url: string; width: number; height: number; alt: string };
}

/**
 * Bir sayfanın başlık, açıklama, canonical ve paylaşım etiketlerini tek yerden üretir.
 * Paylaşım etiketleri kök düzenden devralınmaz (Next alt sayfada nesneyi bütünüyle
 * değiştirir); bu yüzden her sayfa kendi adresi, başlığı ve açıklamasıyla yazılır.
 */
export function pageMetadata({ title, description, path, keywords, image }: PageMetadataInput): Metadata {
  const url = `${siteDetails.siteUrl}${path === "/" ? "" : path}`;
  const shareImage = image ?? defaultShareImage;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteDetails.siteName,
      locale: shareLocale,
      type: "website",
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage.url],
    },
  };
}
