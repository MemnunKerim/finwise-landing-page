import { IPricing } from "@/types";
import { formatTL, palletPrices } from "./palletPrices";

/* Rakamlar palletPrices.ts dosyasından gelir; kartlarda elle fiyat yazılmaz. */
export const tiers: IPricing[] = [
  {
    name: "Palet Depolama",
    price: `${formatTL(palletPrices.storagePerPalletDay)} / palet / gün`,
    description:
      "Her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır; kaç gün depolarsanız o kadar ödersiniz.",
    featuresTitle: "ÖNE ÇIKANLAR",
    features: [
      "Asgari aylık tutar yok",
      "Palet taahhüdü yok",
      "Standart palet: 80 × 120 cm, en fazla 170 cm",
      "Depo yönetim sistemi ve stok raporu ücretsiz",
    ],
    highlight: true,
    cta: { text: "Rezervasyon", href: "/rezervasyon" },
  },
  {
    name: "İndir-Bindir",
    price: `${formatTL(palletPrices.handlingPerPallet)} / palet`,
    description:
      "Forkliftle indirme ve yükleme için tek bedeldir; her palet için girişte bir kez alınır.",
    featuresTitle: "AYRINTILAR VE EK İŞLER",
    features: [
      `Forkliftle indirme ${formatTL(palletPrices.forkliftMovePerPallet)} + yükleme ${formatTL(palletPrices.forkliftMovePerPallet)}`,
      `Paletsiz yük: elle indirme ${formatTL(palletPrices.manualUnloadPerPallet)} / palet`,
      `Palet streçleme (isteğe bağlı): ${formatTL(palletPrices.stretchWrapPerPallet)} / palet`,
      `Barkod etiketi (isteğe bağlı): ${formatTL(palletPrices.barcodeLabelEach)} / etiket`,
    ],
    cta: { text: "Fiyat Teklifi Al", href: "/iletisim" },
  },
];

export const pricingNote =
  "Fiyatlar TL'dir ve KDV hariçtir; standart palet içindir. Kesin kapsam ve fiyat, ürününüz ve palet ölçüleriniz görüldükten sonra teyit edilir.";
