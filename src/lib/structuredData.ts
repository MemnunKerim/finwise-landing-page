import { IFAQ } from "@/types";
import { palletPrices } from "@/data/palletPrices";
import { siteDetails } from "@/data/siteDetails";

/*
 * Makinece okunur veri (schema.org) üreten yardımcılar.
 * Kural: buradaki her bilgi sayfada görünen metinle aynıdır; fiyatlar
 * palletPrices.ts dosyasından gelir, elle rakam yazılmaz.
 */

const siteUrl = siteDetails.siteUrl;

/** Kök düzendeki (layout.tsx) işletme kaydının kimliği. */
export const businessId = `${siteUrl}/#business`;

/**
 * Şirket kaydı. PaletDepo ve Memnun Depo aynı şirketin iki markasıdır; şirketin
 * kaydı memnundepo.com'da tanımlıdır ve iki site aynı kaydı (aynı @id) kullanır.
 * Bu nesne memnundepo.com'un kök düzenindeki "Organization" kaydıyla birebir aynı
 * tutulur: birinde değişen alan ötekinde de değiştirilir.
 */
export const companyId = "https://www.memnundepo.com/#organization";

export const companySchema = {
  "@type": "Organization",
  "@id": companyId,
  name: "Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti.",
  legalName: "Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti.",
  url: "https://www.memnundepo.com",
  logo: "https://www.memnundepo.com/images/logo-fulfillment.png",
  sameAs: [
    "https://www.instagram.com/memnun_depo/",
    "https://www.linkedin.com/company/memnun-depo/",
    "https://www.facebook.com/p/Memnun-Depo-61564830910189/",
  ],
  brand: [
    {
      "@type": "Brand",
      "@id": "https://www.memnundepo.com/#brand",
      name: "Memnun Depo",
      url: "https://www.memnundepo.com",
      description: "E-ticaret fulfillment: mal kabul, depolama, sipariş hazırlama, kargo etiketleme ve iade.",
    },
    {
      "@type": "Brand",
      "@id": `${siteUrl}/#brand`,
      name: "PaletDepo",
      url: siteUrl,
      description: "Sipariş hazırlama olmadan palet depolama.",
    },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+902127584214",
    contactType: "customer service",
    availableLanguage: ["Turkish", "English"],
    areaServed: "TR",
  },
};

/** "/fiyatlar" -> "https://www.paletdepo.com/fiyatlar"; "/" -> site adresi. */
export const absoluteUrl = (path: string): string => `${siteUrl}${path === "/" ? "" : path}`;

/** Sayfadaki soru-cevap listesi. `structuredData: false` işaretli sorular alınmaz. */
export const faqPageSchema = (items: IFAQ[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items
    .filter((faq) => faq.structuredData !== false)
    .map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
});

export interface Crumb {
  name: string;
  /** Sayfanın yolu, "/" ile başlar. */
  path: string;
}

/** Gezinti yolu: Ana Sayfa > … > bu sayfa. Ana sayfa kendiliğinden eklenir. */
export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Ana Sayfa", path: "/" }, ...crumbs].map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});

const pricesUrl = absoluteUrl("/fiyatlar");

/** Birim fiyatlı bir kalem (TL, KDV hariç). */
const unitOffer = (name: string, description: string, price: number, unitText: string) => ({
  "@type": "Offer",
  name,
  description,
  price,
  priceCurrency: "TRY",
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price,
    priceCurrency: "TRY",
    unitText,
    valueAddedTaxIncluded: false,
  },
  url: pricesUrl,
});

/** İki ana kalem: her sayfadaki işletme kaydında da yer alır. */
export const mainOffers = [
  unitOffer(
    "Palet depolama",
    "Her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. Asgari aylık tutar ve palet taahhüdü yoktur.",
    palletPrices.storagePerPalletDay,
    "palet / gün",
  ),
  unitOffer(
    "İndir-bindir",
    "Forkliftle indirme ve yükleme için tek bedeldir; her palet için girişte bir kez alınır.",
    palletPrices.handlingPerPallet,
    "palet",
  ),
];

/** Fiyatlar sayfasında yazan ek işler. */
const extraOffers = [
  unitOffer(
    "Paletsiz ya da dökme yükün elle indirilip paletlenmesi",
    "Paletsiz ya da dökme gelen yük elle indirilir, paletlere dizilir ve öyle stoklanır.",
    palletPrices.manualUnloadPerPallet,
    "palet",
  ),
  unitOffer(
    "Forkliftle yükleme",
    "Elle indirilip paletlenen yükün çıkışında forkliftle yükleme.",
    palletPrices.forkliftMovePerPallet,
    "palet",
  ),
  unitOffer(
    "Palet streçleme",
    "İsteğe bağlıdır.",
    palletPrices.stretchWrapPerPallet,
    "palet",
  ),
  unitOffer(
    "Barkod etiketi",
    "İsteğe bağlıdır.",
    palletPrices.barcodeLabelEach,
    "etiket",
  ),
];

/** Fiyatlar sayfası: palet depolama hizmeti ve fiyat listesinin tamamı. */
export const priceListSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pricesUrl}#palet-depolama`,
  name: "Palet Depolama",
  serviceType: "Palet depolama",
  description:
    "İstanbul Esenyurt'ta palet başı, günlük ücretle palet depolama. Asgari aylık tutar ve palet taahhüdü yoktur. Fiyatlar TL'dir ve KDV hariçtir.",
  url: pricesUrl,
  provider: { "@id": businessId },
  areaServed: { "@type": "City", name: "İstanbul" },
  offers: [...mainOffers, ...extraOffers],
});

/** Hizmetler sayfasındaki hizmet kartları. */
export const serviceListSchema = (services: { title: string; text: string }[], path: string) => ({
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    name: service.title,
    description: service.text,
    url: absoluteUrl(path),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "İstanbul" },
  })),
});
