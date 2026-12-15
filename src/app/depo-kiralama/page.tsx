import Link from "next/link";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import FaqList from "@/components/FaqList";
import { IFAQ } from "@/types";
import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
import { pricingNote } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structuredData";

/*
 * "Depo kiralama" ve "kiralık depo" diye arayan firmalar için karşılaştırma sayfası.
 * Verilen hizmet bina kiralama değil, palet başı depolama hizmetidir; metin bunu açıkça söyler.
 * Rakamların tamamı palletPrices.ts dosyasından gelir; bu sayfada elle fiyat yazılmaz.
 */

const storagePrice = `${formatTL(palletPrices.storagePerPalletDay)} / palet / gün`;
const handlingPrice = `${formatTL(palletPrices.handlingPerPallet)} / palet`;

export const metadata = pageMetadata({
  title: "İstanbul'da Depo Kiralama: Palet Başı Günlük Ücret – PaletDepo",
  description: `Depo kiralamak yerine yalnız depoda duran paletleriniz için ödeyin. İstanbul Esenyurt'ta ${storagePrice}; asgari aylık tutar ve palet taahhüdü yok.`,
  keywords:
    "depo kiralama, kiralık depo, depo kiralama istanbul, depo kiralama fiyatları, günlük depo kiralama, aylık depo kiralama, küçük depo kiralama, kurumsal depo kiralama",
  path: "/depo-kiralama",
});

const highlights = [
  { value: storagePrice, text: "Her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır." },
  { value: "Asgari tutar yok", text: "Asgari aylık tutar ve palet taahhüdü yoktur." },
  { value: `İndir-bindir ${handlingPrice}`, text: "Forkliftle indirme ve yükleme; her palet için girişte bir kez alınır." },
  { value: "Stok takibi ücretsiz", text: "Depo yönetim sistemi ve stok raporu fiyata dahildir." },
];

const comparison = [
  {
    topic: "Neye ödersiniz?",
    rental: "Alanın tamamına sabit aylık bedel; boş kalan bölüm için de ödersiniz.",
    pallet: "Yalnız depoda duran paletlere, kaldıkları gün kadar.",
  },
  {
    topic: "Taahhüt",
    rental: "Çoğunlukla süreli kira sözleşmesi.",
    pallet: "Asgari aylık tutar ve palet taahhüdü yok.",
  },
  {
    topic: "Personel ve forklift",
    rental: "Depo personeli, forklift ve raf düzeni sizin işiniz.",
    pallet: "Paletleri ekibimiz forkliftle indirir, yerleştirir ve yükler.",
  },
  {
    topic: "Stok takibi",
    rental: "Kendi kayıt düzeninizi kurarsınız.",
    pallet: "Depo yönetim sistemi ve stok raporu ücretsiz.",
  },
  {
    topic: "İhtiyaç değişince",
    rental: "Alan sabittir; büyüyünce ya da küçülünce yeni yer aramak gerekir.",
    pallet: "Palet sayınız arttıkça ya da azaldıkça ödediğiniz tutar da değişir.",
  },
  {
    topic: "Başlangıç",
    rental: "Yer arama, sözleşme ve depoyu kullanıma hazırlama.",
    pallet: "Palet sayısını ve tarihi bildirirsiniz; giriş gününü birlikte planlarız.",
  },
];

// Örnek hesaplar: fiyat listesindeki kurala göre (depolama + girişte bir kez indir-bindir).
const fullMonth = estimatePalletCost(20, 30);
const earlyHalf = estimatePalletCost(10, 15);
const lateHalf = estimatePalletCost(10, 30);
const partialExit = {
  storage: earlyHalf.storage + lateHalf.storage,
  handling: earlyHalf.handling + lateHalf.handling,
  total: earlyHalf.total + lateHalf.total,
};
const onePalletMonth = estimatePalletCost(1, 30);

const examples = [
  { label: "5 palet, 30 gün", ...estimatePalletCost(5, 30) },
  { label: "20 palet, 30 gün", ...fullMonth },
  { label: "20 palet, 90 gün", ...estimatePalletCost(20, 90) },
  { label: "20 palet; 10'u 15 gün, 10'u 30 gün kalır", ...partialExit },
];

const audiences = [
  {
    who: "İthalatçılar",
    text: "Gümrük işlemleri tamamlanmış ithal yükü satışa kadar bekletmek için.",
  },
  {
    who: "Üreticiler",
    text: "Sezon öncesi biriken ya da kendi deposuna sığmayan stok için.",
  },
  {
    who: "Toptancılar ve dağıtıcılar",
    text: "İstanbul'da kendi deposunu açmadan stok bulundurmak için.",
  },
  {
    who: "Kısa süreli ihtiyaçlar",
    text: "Depo taşıma, tadilat ya da kampanya dönemlerinde fazla gelen paletler için.",
  },
];

const steps = [
  {
    title: "Palet sayısını ve tarihi bildirin",
    text: "Rezervasyon formuna palet sayısını, başlangıç tarihini ve tahmini süreyi yazın. Sizi arar, giriş gününü birlikte planlarız.",
  },
  {
    title: "Yükünüz depoya gelir",
    text: "Aracınız Esenyurt'taki depomuza gelir; paletler forkliftle indirilir, dökme gelen yük elle indirilip paletlenir ve hepsi depo yönetim sistemine kaydedilir. Nakliye bu fiyatlara dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.",
  },
  {
    title: "İstediğinizde çıkış yapın",
    text: "Çıkışını istediğiniz paletler aracınıza yüklenir. Ay içindeki hizmetler takip eden ayın başında faturalanır.",
  },
];

const faqs: IFAQ[] = [
  {
    question: "Depo kiralamak ile depolama hizmeti almak arasındaki fark nedir?",
    answer:
      "Depo kiraladığınızda bir alanın tamamını sabit bedelle tutarsınız; personeli, forklifti ve stok kaydını kendiniz kurarsınız. " +
      "Depolama hizmetinde mallarınız işletilen bir depoya girer: yalnız kapladığı yer ve kaldığı süre kadar ödersiniz, indirme, yükleme ve stok kaydını depo ekibi yapar.",
  },
  {
    question: "Günlük ya da kısa süreli depo kiralama mümkün mü?",
    answer:
      `Evet. Depolama bedeli günlük hesaplanır (${storagePrice}); paletleriniz kaç gün kalırsa o kadar ödersiniz. ` +
      "Asgari aylık tutar ve palet taahhüdü yoktur. İndir-bindir bedeli her palet için girişte bir kez alınır.",
  },
  {
    question: "Küçük depo kiralama: birkaç palet için yer alabilir miyim?",
    answer:
      "Evet. Asgari palet sayısı yoktur; tek palet de depolayabilirsiniz. " +
      "Küçük bir depo kiralamak yerine yalnız paletlerinizin kapladığı yer için ödersiniz.",
  },
  {
    question: "Aylık depo kiralama fiyatı ne kadar tutar?",
    answer:
      "Sabit bir aylık bedel yoktur; tutar palet sayınıza ve gün sayısına göre çıkar. " +
      `Bir palet ${onePalletMonth.days} gün kalırsa depolama ${formatTL(onePalletMonth.storage)} tutar; buna girişte bir kez alınan ${formatTL(onePalletMonth.handling)} indir-bindir eklenir. ` +
      "Fiyatlar KDV hariçtir.",
  },
  {
    question: "Kurumsal depo kiralamada fatura nasıl düzenlenir?",
    answer:
      "Aldığınız hizmet bina kiralama değil, depolama hizmetidir; faturanız da depolama hizmeti olarak düzenlenir. " +
      "Ay içindeki hizmetler takip eden ayın başında faturalanır; ödeme en geç o ayın 10'unda yapılır.",
  },
  {
    question: "Hangi ürünler depolanabilir?",
    answer:
      "Paletli ya da paletlenebilen kuru yük kabul edilir; depomuz kapalı, kuru ve oda sıcaklığındadır. " +
      "Soğuk zincir ürünleri, tehlikeli kimyasallar ve takviye edici gıdalar kabul edilmez. " +
      "Depomuz gümrüklü antrepo değildir; gümrük işlemleri tamamlanmış ürün kabul edilir.",
  },
  {
    question: "Ürünlerim paletsiz gelirse ya da paletim standart değilse?",
    answer:
      `Yükünüzün paletli gelmesi gerekmez. Paletsiz ya da dökme gelen yükü elle indirir, paletlere dizer ve öyle stoklarız: ${formatTL(palletPrices.manualUnloadPerPallet)} / palet. ` +
      "Standart palet 80 × 120 cm, yükseklik en fazla 170 cm'dir; standart dışı palet ölçüsüne göre palet eşdeğerine çevrilir.",
  },
  {
    question: "Depo nerede?",
    answer:
      "Depomuz İstanbul Avrupa Yakası'nda, Esenyurt'tadır: Zafer Mah. 118. Sk. No 10, Esenyurt / İstanbul.",
  },
];

const primaryButton =
  "bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition";
const secondaryButton =
  "bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition";
const textLink = "text-secondary underline underline-offset-2";

const DepoKiralamaPage = () => (
  <div className="pt-24 pb-16">
    <JsonLd data={breadcrumbSchema([{ name: "Depo Kiralama", path: "/depo-kiralama" }])} />
    <JsonLd data={faqPageSchema(faqs)} />
    <Container>
      {/* Giriş */}
      <section className="text-center mb-16">
        <SectionTitle>
          <h1 className="mb-6">Depo Kiralama: Bina Kiralamadan, Palet Başı Günlük Ücretle</h1>
        </SectionTitle>
        <div className="text-lg text-foreground-accent max-w-3xl mx-auto space-y-4 mb-8">
          <p>
            Kiralık depo arayan firmaların çoğunun ihtiyacı bir bina değil, paletlerini koyacağı yer ve
            o paletleri indirip yükleyecek bir ekiptir.
          </p>
          <p>
            PaletDepo&apos;da bina kiralamazsınız; İstanbul Esenyurt&apos;taki depomuzda depolama hizmeti
            alırsınız. Yalnız depoda duran paletleriniz için, kaldıkları gün kadar ödersiniz.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/rezervasyon" className={primaryButton}>
            Rezervasyon Yap
          </Link>
          <Link href="/iletisim" className={secondaryButton}>
            Fiyat Teklifi Al
          </Link>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {highlights.map((item) => (
            <li key={item.value} className="bg-hero-background rounded-xl p-6">
              <p className="text-xl font-bold mb-2">{item.value}</p>
              <p className="text-sm text-foreground-accent">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Karşılaştırma */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Depo Kiralama ile Palet Başı Depolamanın Farkı</h2>
        </SectionTitle>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-left text-sm md:text-base border-collapse">
            <thead>
              <tr className="bg-hero-background">
                <th scope="col" className="p-3 md:p-4 w-1/4">
                  <span className="sr-only">Konu</span>
                </th>
                <th scope="col" className="p-3 md:p-4 font-semibold">
                  Kiralık depo
                </th>
                <th scope="col" className="p-3 md:p-4 font-semibold">
                  Palet başı depolama (PaletDepo)
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.topic} className="border-b border-gray-200 align-top">
                  <th scope="row" className="p-3 md:p-4 font-semibold">
                    {row.topic}
                  </th>
                  <td className="p-3 md:p-4 text-foreground-accent">{row.rental}</td>
                  <td className="p-3 md:p-4">{row.pallet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="max-w-3xl mx-auto mt-10">
          <h3 className="text-xl md:text-2xl font-bold mb-3">Hangi durumda depo kiralamak daha doğru?</h3>
          <p className="text-foreground-accent">
            Stoğunuz yıl boyunca yüksek ve sabitse, mallarınız üzerinde her gün kendi ekibinizle
            çalışıyorsanız ya da üretim ve ofis için de alana ihtiyacınız varsa bina kiralamak daha uygun
            olabilir. Stoğunuz dönemden döneme değişiyorsa ya da bir depoyu dolduracak kadar malınız yoksa
            palet başı depolama sizi sabit kira yükünden kurtarır.
          </p>
        </div>
      </section>

      {/* Fiyat */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Depo Kiralama Fiyatı Nasıl Hesaplanır?</h2>
        </SectionTitle>
        <div className="max-w-3xl mx-auto space-y-4 text-foreground-accent mb-8">
          <p>
            Depolama alanı kiralarken fiyat genellikle metrekareye göre belirlenir ve alan boş kalsa da
            ödenir. PaletDepo&apos;da fiyat palete göredir: depolama {storagePrice}, indir-bindir{" "}
            {handlingPrice} (forkliftle indirme ve yükleme; her palet için girişte bir kez).
          </p>
        </div>
        <div className="max-w-4xl mx-auto overflow-x-auto">
          <table className="w-full text-left text-sm md:text-base border-collapse">
            <caption className="sr-only">Palet başı depolama için örnek hesaplar (KDV hariç)</caption>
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
            Son satır farkı gösterir: 20 paletin yarısı 15. günde çıkınca tutar {formatTL(fullMonth.total)}{" "}
            yerine {formatTL(partialExit.total)} olur. Kiralık depoda alan boşalsa da aynı bedel ödenir.
          </p>
          <p className="text-sm">
            {pricingNote} {palletPrices.quoteAbovePallets} paletin üzerindeki talepler için kesin fiyat
            teklifle bildirilir.
          </p>
          <p>
            Ek işlerle birlikte tüm liste:{" "}
            <Link href="/fiyatlar" className={textLink}>
              palet depolama fiyatları
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Kimler için */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Kimler İçin Uygun?</h2>
        </SectionTitle>
        <ul className="max-w-3xl mx-auto space-y-4">
          {audiences.map((item) => (
            <li key={item.who}>
              <span className="font-semibold">{item.who}:</span>{" "}
              <span className="text-foreground-accent">{item.text}</span>
            </li>
          ))}
          <li>
            <span className="font-semibold">E-ticaret satıcıları:</span>{" "}
            <span className="text-foreground-accent">
              Siparişlerinizin toplanıp kargolanmasını da istiyorsanız bu hizmeti{" "}
              <a
                href="https://www.memnundepo.com"
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                Memnun Depo
              </a>{" "}
              verir; PaletDepo, Memnun Depo&apos;nun palet depolama markasıdır.
            </span>
          </li>
        </ul>
      </section>

      {/* Süreç */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Nasıl Başlarsınız?</h2>
        </SectionTitle>
        <ol className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-hero-background rounded-xl p-6">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-black font-bold mb-4"
              >
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-base text-foreground-accent">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sık sorulan sorular */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Depo Kiralama Hakkında Sık Sorulan Sorular</h2>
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
          <a href="tel:+902127584214" className={secondaryButton}>
            0 (212) 758 42 14
          </a>
        </div>
      </section>
    </Container>
  </div>
);

export default DepoKiralamaPage;
