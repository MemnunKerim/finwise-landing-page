import type { Metadata } from "next";
import { GoogleAnalytics } from '@next/third-parties/google';
import { Source_Sans_3, Manrope } from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteDetails } from '@/data/siteDetails';
import WhatsAppFloating from "@/components/WhatsAppFloating";
import "./globals.css";

const manrope = Manrope({ subsets: ['latin'] });
const sourceSans = Source_Sans_3({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.paletdepo.com'),
  title: siteDetails.metadata.title,
  description: siteDetails.metadata.description,
  keywords: siteDetails.metadata.keywords,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    url: siteDetails.siteUrl,
    type: 'website',
    images: [
      {
        url: '/images/warehouse-hero.webp',
        width: 1200,
        height: 675,
        alt: siteDetails.siteName + ' - Palet Depolama Hizmetleri',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteDetails.metadata.title,
    description: siteDetails.metadata.description,
    images: ['/images/warehouse-hero.webp'],
  },
};

export function generateViewport() {
  return {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#3B82F6',
  }
}

// Schema markup için JSON-LD
const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://www.paletdepo.com/#business",
      "name": "PaletDepo - Memnun Depo Nakliyat Lojistik",
      "alternateName": "PaletDepo",
      "description": "İstanbul Esenyurt merkezli palet depolama ve lojistik hizmetleri. Günlük ve aylık palet kiralama, güvenli depolama çözümleri.",

      "url": "https://www.paletdepo.com",
      "logo": "https://www.paletdepo.com/images/logo.png",
      "image": "https://www.paletdepo.com/images/warehouse-hero.webp",

      "telephone": "+902127584214",
      "email": "selam@paletdepo.com",

      "foundingDate": "2020",
      "currenciesAccepted": "TRY",
      "paymentAccepted": ["Cash", "Credit Card", "Bank Transfer"],

      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Zafer Mah. 118.Sk. No 10",
        "addressLocality": "Esenyurt",
        "addressRegion": "İstanbul",
        "postalCode": "34513",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 41.0229381,
        "longitude": 28.6840043,
        "address": "Zafer Mah. 118.Sk. No 10, Esenyurt, İstanbul"

      },
      "hasMap": "https://www.google.com/maps?cid=5797753440602576799",
      "parentOrganization": { "@id": "https://www.paletdepo.com/#organization" },
"areaServed": [
  {
    "@type": "Place",
    "name": "Esenyurt",
    "containedInPlace": {
      "@type": "City",
      "name": "İstanbul"
    }
  },
  {
    "@type": "Place",
    "name": "Büyükçekmece",
    "containedInPlace": {
      "@type": "City", 
      "name": "İstanbul"
    }
  },
  {
    "@type": "Place",
    "name": "Beylikdüzü",
    "containedInPlace": {
      "@type": "City",
      "name": "İstanbul"
    }
  },
  {
    "@type": "Place",
    "name": "Avcılar",
    "containedInPlace": {
      "@type": "City",
      "name": "İstanbul"
    }
  },
  {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 41.0229381,
      "longitude": 28.6840043
    },
    "geoRadius": "100000",
    "description": "İstanbul merkezli 100km yarıçapında hizmet alanı"
  }
],
      "priceRange": "₺₺",
      "openingHours": [
        "Mo 00:00-23:59",
        "Tu 00:00-23:59", 
        "We 00:00-23:59",
        "Th 00:00-23:59",
        "Fr 00:00-23:59",
        "Sa 00:00-23:59",
        "Su 00:00-23:59"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Palet Depolama Hizmetleri",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Günlük Palet Depolama",
              "description": "Günlük bazda esnek palet depolama hizmeti"
            }
          }
        ]
      }
    },
    {
      "@type": "Organization",
      "@id": "https://www.paletdepo.com/#organization",
      "name": "Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti.",
      "legalName": "Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti.",
      "url": "https://www.paletdepo.com",
      "logo": "https://www.paletdepo.com/images/logo.png",
      "sameAs": [
        "https://www.instagram.com/memnun_depo/",
        "https://www.linkedin.com/company/memnun-depo/",
        "https://www.facebook.com/p/Memnun-Depo-61564830910189/"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+902127584214",
        "contactType": "customer service",
        "availableLanguage": ["Turkish", "English"],
        "areaServed": "TR"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.paletdepo.com/#website",
      "url": "https://www.paletdepo.com",
      "name": "PaletDepo",
      "description": "İstanbul Esenyurt merkezli palet depolama ve lojistik hizmetleri",
      "publisher": {
        "@id": "https://www.paletdepo.com/#organization"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${manrope.className} ${sourceSans.className} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaData),
          }}/>
        {siteDetails.googleAnalyticsId && <GoogleAnalytics gaId={siteDetails.googleAnalyticsId} />}
        <Header />
        <main>
          {children}
        </main>
        <WhatsAppFloating />
        <Footer />
      </body>
    </html>
  );
}
