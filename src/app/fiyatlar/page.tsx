import Link from "next/link";

import Section from "@/components/Section";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import FaqList from "@/components/FaqList";
import Pricing from "@/components/Pricing/Pricing";
import { IFAQ } from "@/types";
import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
import { warehouse } from "@/data/warehouse";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, priceListSchema } from "@/lib/structuredData";

/*
 * Fiyat listesi + örnek hesaplar + fiyata ne dahil + sık sorulan sorular.
 * Sayfadaki her tutar palletPrices.ts dosyasından hesaplanır; elle rakam yazılmaz.
 */

const storagePrice = `${formatTL(palletPrices.storagePerPalletDay)} / palet / gün`;
const handlingPrice = `${formatTL(palletPrices.handlingPerPallet)} / palet`;
const manualUnloadPrice = `${formatTL(palletPrices.manualUnloadPerPallet)} / palet`;
const forkliftMovePrice = `${formatTL(palletPrices.forkliftMovePerPallet)} / palet`;

export const metadata = pageMetadata({
  title: "Palet Depolama Fiyatları: Palet Başı Günlük Ücret – PaletDepo",
  description: `Palet depolama ${storagePrice}, indir-bindir ${handlingPrice}. Asgari aylık tutar yok. Örnek hesaplar ve fiyata dahil olanlar bu sayfada.`,
  path: "/fiyatlar",
});

// Örnek hesaplar: depolama + girişte bir kez indir-bindir.
const onePalletMonth = estimatePalletCost(1, 30);
const fullMonth = estimatePalletCost(20, 30);
const earlyHalf = estimatePalletCost(10, 15);
const lateHalf = estimatePalletCost(10, 30);
const partialExit = {
  storage: earlyHalf.storage + lateHalf.storage,
  handling: earlyHalf.handling + lateHalf.handling,
  total: earlyHalf.total + lateHalf.total,
};

const examples = [
  { label: "1 palet, 30 gün", ...onePalletMonth },
  { label: "10 palet, 15 gün", ...earlyHalf },
  { label: "10 palet, 30 gün", ...lateHalf },
  { label: "20 palet, 90 gün", ...estimatePalletCost(20, 90) },
  { label: "20 palet; 10'u 15 gün, 10'u 30 gün kalır", ...partialExit },
];

const included = [
  "Depolama ücreti: kapalı, kuru ve oda sıcaklığındaki depoda palet yeri",
  "İndir-bindir ücreti: forkliftle indirme ve çıkışta yükleme (girişte bir kez alınır)",
  "Depo yönetim sistemi kaydı, stok raporu ve müşteri paneli (ücretsiz)",
  "7 gün 24 saat güvenlik; deponun tamamında alarm sistemi ve kamera",
];

const charged = [
  `Paletsiz ya da dökme yükün elle indirilip paletlenmesi: ${manualUnloadPrice}`,
  `Palet streçleme (isteğe bağlı): ${formatTL(palletPrices.stretchWrapPerPallet)} / palet`,
  `Barkod etiketi (isteğe bağlı): ${formatTL(palletPrices.barcodeLabelEach)} / etiket`,
  "Palet güçlendirme ve sevkiyat hazırlığı: fiyat teklifle bildirilir",
  "Çalışma saatleri dışındaki giriş ve çıkışlar: mesai ücretine tabidir",
  "Nakliye ve gümrük: bu fiyatlara dahil değildir",
  "KDV: fiyatlara dahil değildir",
];

const faqs: IFAQ[] = [
  {
    question: "Palet depolama fiyatı ne kadar?",
    answer:
      `Depolama ${storagePrice}; her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. ` +
      `İndir-bindir ${handlingPrice}; giriş ve çıkış için tek bedeldir, girişte bir kez alınır. Fiyatlar KDV hariçtir.`,
  },
  {
    question: "Bir paletin aylık depolama ücreti ne kadar tutar?",
    answer:
      "Sabit bir aylık bedel yoktur; ücret günlük hesaplanır. " +
      `Bir palet ${onePalletMonth.days} gün kalırsa depolama ${formatTL(onePalletMonth.storage)} tutar; buna girişte bir kez alınan ${formatTL(onePalletMonth.handling)} indir-bindir eklenir.`,
  },
  {
    question: "Asgari tutar ya da taahhüt var mı?",
    answer:
      "Hayır. Asgari aylık tutar ve palet taahhüdü yoktur; tek palet de depolayabilirsiniz. Palet sayınız azaldıkça depolama bedeli de düşer.",
  },
  {
    question: "Standart dışı palet nasıl ücretlendirilir?",
    answer:
      "Standart palet 80 × 120 cm, yükseklik en fazla 170 cm'dir. Standart dışı palet, ölçüsüne göre palet eşdeğerine çevrilir; " +
      "örneğin 100 × 120 cm palet 1,25 palet sayılır.",
  },
  {
    question: "Yüküm paletsiz ya da dökme gelirse ne öderim?",
    answer:
      `Yükünüzün paletli gelmesi gerekmez. Paletsiz ya da dökme gelen yükü elle indirir, paletlere dizer ve öyle stoklarız: ${manualUnloadPrice}. ` +
      `Bu paletlerin çıkışında forkliftle yükleme ${forkliftMovePrice} alınır. Depolama ücreti, yükünüzün oluşturduğu palet sayısı üzerinden hesaplanır.`,
  },
  {
    question: "Depo kiralama fiyatlarından farkı ne?",
    answer:
      "Depo kiralamada bir alanın tamamı için sabit aylık bedel ödenir; personel, forklift ve raf da sizdedir. " +
      "Lojistik depolamada fiyat palete göredir: yalnız depoda duran paletleriniz için, kaldıkları gün kadar ödersiniz.",
  },
  {
    question: "Mesai saatleri dışında giriş-çıkış ücretli mi?",
    answer:
      `Evet. Depomuz hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday} saatlerinde açıktır. ${warehouse.hours.outsideNote}`,
  },
  {
    question: `${palletPrices.quoteAbovePallets} paletten fazlası için fiyat nasıl belirlenir?`,
    answer: `${palletPrices.quoteAbovePallets} paletin üzerindeki talepler için kesin fiyat teklifle bildirilir.`,
  },
  {
    question: "Fatura ve ödeme nasıl işler?",
    answer:
      "Ay içindeki hizmetler takip eden ayın başında faturalanır; ödeme en geç o ayın 10'unda yapılır. Fiyatlar KDV hariçtir.",
  },
];

const primaryButton =
  "bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition";
const secondaryButton =
  "bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition";
const textLink = "text-secondary underline underline-offset-2";

const FiyatlarPage = () => (
  <Container className="pt-24 pb-16">
    <JsonLd data={breadcrumbSchema([{ name: "Fiyatlar", path: "/fiyatlar" }])} />
    <JsonLd data={priceListSchema()} />
    <JsonLd data={faqPageSchema(faqs)} />
    <Section
      id="pricing"
      headingLevel="h1"
      title="Palet Depolama Fiyatları"
      description="Kaç palet, kaç gün depolarsanız o kadar ödersiniz."
    >
      <Pricing headingLevel="h2" />
    </Section>

    {/* Örnek hesaplar */}
    <section className="mb-16">
      <SectionTitle>
        <h2 className="text-center mb-8">Örnek Hesaplar</h2>
      </SectionTitle>
      <div className="max-w-3xl mx-auto space-y-4 text-foreground-accent mb-8">
        <p>
          Depolama ücreti günlüktür: her gün depoda fiilen bulunan palet sayısı{" "}
          {formatTL(palletPrices.storagePerPalletDay)} ile çarpılır. İndir-bindir her palet için girişte bir
          kez alınır.
        </p>
      </div>
      <div className="max-w-4xl mx-auto overflow-x-auto">
        <table className="w-full text-left text-sm md:text-base border-collapse">
          <caption className="sr-only">Palet depolama için örnek hesaplar (KDV hariç)</caption>
          <thead>
            <tr className="bg-hero-background">
              <th scope="col" className="p-3 md:p-4 font-semibold">
                Örnek
              </th>
              <th scope="col" className="p-3 md:p-4 font-semibold text-right">
                Depolama
              </th>
              <th scope="col" className="p-3 md:p-4 font-semibold text-right">
                İndir-bindir
              </th>
              <th scope="col" className="p-3 md:p-4 font-semibold text-right">
                Toplam
              </th>
            </tr>
          </thead>
          <tbody>
            {examples.map((row) => (
              <tr key={row.label} className="border-b border-gray-200 align-top">
                <th scope="row" className="p-3 md:p-4 font-normal">
                  {row.label}
                </th>
                <td className="p-3 md:p-4 text-right whitespace-nowrap">{formatTL(row.storage)}</td>
                <td className="p-3 md:p-4 text-right whitespace-nowrap">{formatTL(row.handling)}</td>
                <td className="p-3 md:p-4 text-right whitespace-nowrap font-semibold">
                  {formatTL(row.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="max-w-3xl mx-auto mt-6 space-y-3 text-foreground-accent">
        <p>
          Son satır palet sayısı azalınca ne olduğunu gösterir: 20 paletin yarısı 15. günde çıkınca tutar{" "}
          {formatTL(fullMonth.total)} yerine {formatTL(partialExit.total)} olur.
        </p>
        <p className="text-sm">
          Tutarlar KDV hariçtir ve standart palet içindir. {palletPrices.quoteAbovePallets} paletin
          üzerindeki talepler için kesin fiyat teklifle bildirilir.
        </p>
      </div>
    </section>

    {/* Fiyata ne dahil */}
    <section className="mb-16">
      <SectionTitle>
        <h2 className="text-center mb-8">Fiyata Ne Dahil?</h2>
      </SectionTitle>
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">Fiyata dahil olanlar</h3>
          <ul className="space-y-2 text-foreground-accent">
            {included.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-2.5 w-2 h-2 bg-primary rounded-full shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border border-gray-200 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-3">Ayrıca ücretlendirilenler</h3>
          <ul className="space-y-2 text-foreground-accent">
            {charged.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="mt-2.5 w-2 h-2 bg-gray-400 rounded-full shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="max-w-3xl mx-auto mt-6 text-center text-foreground-accent">
        Hizmetlerin ayrıntısı:{" "}
        <Link href="/hizmetler" className={textLink}>
          lojistik depolama hizmeti
        </Link>
        . Depo kiralamayı mı düşünüyorsunuz?{" "}
        <Link href="/depo-kiralama" className={textLink}>
          Depo kiralama ile palet başı depolamanın karşılaştırması
        </Link>
      </p>
    </section>

    {/* Sık sorulan sorular */}
    <section className="mb-16">
      <SectionTitle>
        <h2 className="text-center mb-8">Palet Depolama Fiyatları Hakkında Sık Sorulan Sorular</h2>
      </SectionTitle>
      <FaqList
        items={faqs}
        className="w-full max-w-3xl mx-auto border-b"
        defaultOpenIndex={0}
        keepAnswersInPage
      />
    </section>

    {/* Kapanış */}
    <section className="bg-hero-background rounded-xl p-8 text-center">
      <SectionTitle>
        <h2 className="mb-4">Paletleriniz İçin Yer Ayırtın</h2>
      </SectionTitle>
      <p className="text-foreground-accent max-w-2xl mx-auto mb-6">
        Palet sayısını ve tarihi yazın; sizi arayıp giriş gününü birlikte planlayalım.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link href="/rezervasyon" className={primaryButton}>
          Rezervasyon Yap
        </Link>
        <Link href="/iletisim" className={secondaryButton}>
          Fiyat Teklifi Al
        </Link>
        <a href={`tel:${warehouse.phoneHref}`} className={secondaryButton}>
          {warehouse.phoneDisplay}
        </a>
      </div>
    </section>
  </Container>
);

export default FiyatlarPage;
