import { formatTL, palletPrices } from "@/data/palletPrices";

// Fiyat elle yazılmaz; palletPrices dosyasından okunur.
export const heroDetails = {
    heading: "İstanbul'da Palet Depolama: İhtiyacınız Kadar Depo Alanı",
    subheading: `İstanbul Esenyurt'taki depomuzda palet bazında lojistik depolama: ${formatTL(palletPrices.storagePerPalletDay)} / palet / gün (KDV hariç). Tek palet de olur, asgari aylık tutar yok; yükünüz paletli gelmek zorunda değil. Büyükçekmece, Beylikdüzü, Avcılar ve tüm İstanbul'dan palet kabul ediyoruz.`,
    centerImageSrc: '/images/warehouse-hero.webp',
}