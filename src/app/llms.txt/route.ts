import { footerDetails } from "@/data/footer";
import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
import { siteDetails } from "@/data/siteDetails";
import { acceptedGoods, notAcceptedGoods } from "@/data/storageScope";
import { warehouse } from "@/data/warehouse";

/*
 * /llms.txt: yapay zekâ araçları için sitenin kısa, düz metin özeti (llmstxt.org biçimi).
 * Fiyatlar, saatler ve kabul edilen yükler sayfalarla aynı dosyalardan okunur;
 * buraya elle rakam yazılmaz. Derlemede bir kez üretilir.
 */
export const dynamic = "force-static";

const page = (path: string) => `${siteDetails.siteUrl}${path}`;
const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join("\n");

// İngilizce bölüm için: 15500 -> "TRY 15,500"
const tryAmount = (amount: number) => `TRY ${amount.toLocaleString("en-US")}`;

const p = palletPrices;
const onePallet = estimatePalletCost(1, 30);
const tenPallets = estimatePalletCost(10, 30);
const internationalPhone = warehouse.phoneHref.replace(/^\+90(\d{3})(\d{3})(\d{2})(\d{2})$/, "+90 $1 $2 $3 $4");

const body = `# PaletDepo

> İstanbul Esenyurt'ta firmalar için palet depolama: palet başı, günlük ücret. Asgari aylık tutar ve palet taahhüdü yok. / Pallet storage for businesses in Esenyurt, Istanbul: priced per pallet per day, with no minimum monthly charge and no pallet commitment.

PaletDepo, Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti.'nin palet depolama markasıdır. Bu dosyadaki fiyatlar sitedekilerle aynı kaynaktan üretilir.

**Temel bilgiler**

- Hizmet: firmalar için lojistik depolama. Paletler kapalı, kuru ve oda sıcaklığındaki depoda saklanır; giren ve çıkan her palet depo yönetim sistemine kaydedilir, stok müşteri panelinden izlenir.
- Adres: ${warehouse.fullAddress}
- Tek depo: PaletDepo'nun tek deposu bu adrestedir; başka ilçede ya da ilde deposu yoktur. İstanbul'un bütün ilçelerinden ve çevre illerden gelen paletler bu depoda kabul edilir.
- Çalışma saatleri: hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday}. ${warehouse.hours.outsideNote}
- İletişim: ${warehouse.phoneDisplay}, ${warehouse.email}
- Araç girişi: TIR depoya girer; yandan indirme de yapılabilir. Paletler forkliftle indirilir.
- Paletsiz ya da dökme gelen yük elle indirilir, paletlere dizilir ve öyle stoklanır.
- Güvenlik: depoda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Ürünler, mücbir sebepler dışında, sözleşmeyle alış fiyatı üzerinden koruma altındadır.
- Asgari aylık tutar ve palet taahhüdü yoktur; tek palet de depolanır. Paletler kaç gün kalırsa o kadar ödenir.
- PaletDepo yalnız palet depolama içindir. Sipariş hazırlama, kargo ve iade (e-ticaret fulfillment) aynı şirketin Memnun Depo markasıyla verilir; fiyat listesi ayrıdır: https://www.memnundepo.com

**Fiyatlar (TL, KDV hariç)**

- Palet depolama: ${formatTL(p.storagePerPalletDay)} / palet / gün. Her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır.
- İndir-bindir: ${formatTL(p.handlingPerPallet)} / palet. Forkliftle indirme ve çıkışta yükleme için tek bedeldir; girişte bir kez alınır.
- Paletsiz ya da dökme yükün elle indirilip paletlenmesi: ${formatTL(p.manualUnloadPerPallet)} / palet. Bu paletlerin çıkışında forkliftle yükleme ${formatTL(p.forkliftMovePerPallet)} / palet.
- Palet streçleme (isteğe bağlı): ${formatTL(p.stretchWrapPerPallet)} / palet.
- Barkod etiketi (isteğe bağlı): ${formatTL(p.barcodeLabelEach)} / etiket.
- Standart palet 80 × 120 cm, yükseklik en fazla 170 cm'dir. Standart dışı palet, ölçüsüne göre palet eşdeğerine çevrilir; örneğin 100 × 120 cm palet 1,25 palet sayılır.
- Örnek: ${onePallet.pallets} palet, ${onePallet.days} gün = ${formatTL(onePallet.storage)} depolama + ${formatTL(onePallet.handling)} indir-bindir = ${formatTL(onePallet.total)} + KDV.
- Örnek: ${tenPallets.pallets} palet, ${tenPallets.days} gün = ${formatTL(tenPallets.storage)} depolama + ${formatTL(tenPallets.handling)} indir-bindir = ${formatTL(tenPallets.total)} + KDV.
- ${p.quoteAbovePallets} paletin üzerindeki talepler için kesin fiyat teklifle bildirilir.
- Ay içindeki hizmetler takip eden ayın başında faturalanır; ödeme en geç o ayın 10'unda yapılır.
- Nakliye ve gümrük bu fiyatlara dahil değildir. Çalışma saatleri dışındaki giriş ve çıkışlar mesai ücretine tabidir.

**Kabul edilen yükler**

${list(acceptedGoods)}

**Kabul edilmeyen yükler**

${list(notAcceptedGoods)}

**Key facts (English)**

- Service: pallet storage for businesses. Pallets are kept in a closed, dry, room-temperature warehouse; every pallet in and out is recorded in the warehouse management system and stock is visible in the customer panel.
- Address: ${warehouse.streetAddress}, 34513 Esenyurt / Istanbul, Türkiye
- Single location: PaletDepo has one warehouse, at this address; it has no other warehouse in any other district or city. Pallets from all districts of Istanbul and from neighbouring provinces are accepted at this warehouse.
- Opening hours: Mon–Fri ${warehouse.hours.weekdays}, Sat ${warehouse.hours.saturday}. Entries and exits outside these hours are by prior reservation and subject to an overtime fee.
- Contact: ${internationalPhone}, ${warehouse.email}
- Articulated trucks can drive into the warehouse; side unloading is also possible. Pallets are unloaded by forklift.
- Loose or unpalletised cargo is unloaded by hand, stacked on pallets and stored that way.
- Security: on-site security 24 hours a day, 7 days a week; the whole warehouse is covered by an alarm system and cameras. Goods are protected by contract at their purchase price, except in cases of force majeure.
- No minimum monthly charge and no pallet commitment; a single pallet is accepted.
- PaletDepo is for pallet storage only. E-commerce fulfillment (order preparation, shipping, returns) is offered by the same company under the Memnun Depo brand, with a separate price list: https://www.memnundepo.com

**Pricing (TRY, excluding VAT)**

- Pallet storage: ${tryAmount(p.storagePerPalletDay)} / pallet / day, calculated from the pallets actually in the warehouse each day.
- Handling: ${tryAmount(p.handlingPerPallet)} / pallet. One fee for forklift unloading on entry and loading on exit; charged once, on entry.
- Manual unloading and palletising of loose cargo: ${tryAmount(p.manualUnloadPerPallet)} / pallet. Forklift loading of those pallets on exit: ${tryAmount(p.forkliftMovePerPallet)} / pallet.
- Stretch wrapping (optional): ${tryAmount(p.stretchWrapPerPallet)} / pallet. Barcode label (optional): ${tryAmount(p.barcodeLabelEach)} / label.
- Standard pallet: 80 × 120 cm, up to 170 cm high. Other sizes are converted to pallet equivalents by footprint; a 100 × 120 cm pallet counts as 1.25 pallets.
- Example: ${tenPallets.pallets} pallets for ${tenPallets.days} days = ${tryAmount(tenPallets.storage)} storage + ${tryAmount(tenPallets.handling)} handling = ${tryAmount(tenPallets.total)} + VAT.
- Requests above ${p.quoteAbovePallets} pallets are quoted individually.
- Services are invoiced at the start of the following month; payment is due by the 10th of that month.
- Not accepted: cold-chain goods, hazardous chemicals, food supplements, and cargo that has not cleared customs (the warehouse is not a bonded warehouse).
- Transport and customs services are not included in these prices.

## Sayfalar

- [Palet depolama fiyatları](${page("/fiyatlar")}): Fiyat listesi, örnek hesaplar, fiyata dahil olanlar
- [Lojistik depolama hizmeti](${page("/hizmetler")}): Hizmetler, kabul edilen ve edilmeyen yükler, süreç
- [Depo kiralama](${page("/depo-kiralama")}): Bina kiralamak ile palet başı depolama arasındaki fark
- [Esenyurt deposu](${page("/esenyurt-depolama")}): Adres, çalışma saatleri, araç girişi
- [Hizmet alanları](${page("/bolgeler")}): Tek depo Esenyurt'ta; hangi ilçe ve illerden palet kabul edildiği
- [Rezervasyon](${page("/rezervasyon")}): Rezervasyon formu
- [İletişim](${page("/iletisim")}): Telefon, e-posta ve teklif formu
- [Blog](${page("/blog")}): Palet depolama ve lojistik rehberleri

## Optional

- [Memnun Depo](https://www.memnundepo.com): Aynı şirketin e-ticaret fulfillment markası / The same company's e-commerce fulfillment brand
- [Google Haritalar / Google Maps](${warehouse.mapUrl}): İşletme kaydı / Business listing
- [Instagram](${footerDetails.socials.instagram})
- [LinkedIn](${footerDetails.socials.linkedin})
- [Facebook](${footerDetails.socials.facebook})
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
