import Link from "next/link";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import FaqList from "@/components/FaqList";
import { IFAQ } from "@/types";
import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { acceptedGoods, notAcceptedGoods } from "@/data/storageScope";
import { breadcrumbSchema, faqPageSchema, serviceListSchema } from "@/lib/structuredData";

/*
 * Firmalara verilen depolama hizmetinin sayfası ("lojistik depolama", "depolama hizmeti" aramaları).
 * Eskiden ana sayfadaki avantajlar bölümünün kopyasıydı; şimdi kendi metni var.
 * Rakamların tamamı palletPrices.ts dosyasından gelir; bu sayfada elle fiyat yazılmaz.
 */

const storagePrice = `${formatTL(palletPrices.storagePerPalletDay)} / palet / gün`;
const handlingPrice = `${formatTL(palletPrices.handlingPerPallet)} / palet`;

export const metadata = pageMetadata({
  title: "Lojistik Depolama Hizmeti: Palet Başı Depolama – PaletDepo",
  description:
    "İstanbul Esenyurt'ta firmalar için lojistik depolama hizmeti: palet depolama, forkliftle indir-bindir, paletleme ve stok takibi. Asgari aylık tutar yok.",
  keywords:
    "lojistik depolama, depolama hizmeti, lojistik depo, palet depolama hizmeti, depolama hizmeti veren firmalar, istanbul depolama hizmeti",
  path: "/hizmetler",
});

// Fiyat listesinde rakamı olmayan işler için.
const quoted = "Fiyat teklifle bildirilir";

const services = [
  {
    title: "Palet depolama",
    text: "Paletleriniz kapalı, kuru ve oda sıcaklığındaki depomuzda saklanır. Standart palet 80 × 120 cm, yükseklik en fazla 170 cm'dir; standart dışı palet ölçüsüne göre palet eşdeğerine çevrilir.",
    price: storagePrice,
  },
  {
    title: "İndir-bindir",
    text: "Paletler aracınızdan forkliftle indirilir, çıkışta aracınıza yüklenir. İndirme ve yükleme için tek bedeldir; her palet için girişte bir kez alınır.",
    price: handlingPrice,
  },
  {
    title: "Paletleme ve ek işler",
    text: "Yükünüzün paletli gelmesi gerekmez. Paletsiz ya da dökme gelen yükü elle indirir, paletlere dizer ve öyle stoklarız. İsterseniz paletleri streçler, barkod etiketi basarız.",
    price: `Elle indirme ${formatTL(palletPrices.manualUnloadPerPallet)} / palet · streçleme ${formatTL(palletPrices.stretchWrapPerPallet)} / palet · etiket ${formatTL(palletPrices.barcodeLabelEach)} / adet`,
  },
  {
    title: "Palet güçlendirme",
    text: "Yükün dağılmaması için paletler köşebentle desteklenir ve plastik çemberle sabitlenir.",
    price: quoted,
  },
  {
    title: "Sevkiyat hazırlığı",
    text: "Biriken paletleri TIR ya da konteyner sevkiyatı için hazırlar, farklı paletleri tek sevkiyatta birleştiririz. Yüklemeden önce adet sayımı ve hasar kontrolü yapılır.",
    price: quoted,
  },
  {
    title: "Stok takibi",
    text: "Giren ve çıkan her palet depo yönetim sistemine kaydedilir; stoğunuzu müşteri panelinden izleyebilirsiniz.",
    price: "Depo yönetim sistemi ve stok raporu ücretsiz",
  },
];

const steps = [
  {
    title: "Talep",
    text: "Palet sayısını, başlangıç tarihini ve tahmini süreyi bildirirsiniz; giriş gününü birlikte planlarız.",
  },
  {
    title: "Mal kabul",
    text: "Aracınız depoya gelir. Paletler forkliftle indirilir; dökme gelen yük elle indirilip paletlenir. Hepsi depo yönetim sistemine kaydedilir.",
  },
  {
    title: "Depolama",
    text: "Paletleriniz depoda durduğu sürece günlük ücret işler; palet sayınız azaldıkça bedel de düşer.",
  },
  {
    title: "Çıkış ve fatura",
    text: "Çıkışını istediğiniz paletler aracınıza yüklenir. Ay içindeki hizmetler takip eden ayın başında faturalanır.",
  },
];

const example = estimatePalletCost(10, 30);

const faqs: IFAQ[] = [
  {
    question: "Lojistik depolama nedir?",
    answer:
      "Lojistik depolama, bir firmanın ürünlerinin tedarik ile satış arasındaki sürede işletilen bir depoda saklanması ve giriş-çıkışlarının kayıt altında yürütülmesidir. " +
      "Firma depo kurmaz; yer, ekip, forklift ve stok kaydı depolama hizmetini veren firmadadır.",
  },
  {
    question: "Depolama hizmetinin fiyatı nasıl hesaplanır?",
    answer:
      `Depolama ${storagePrice}; her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. İndir-bindir ${handlingPrice}; girişte bir kez alınır. ` +
      `Örnek: ${example.pallets} palet, ${example.days} gün = ${formatTL(example.storage)} depolama + ${formatTL(example.handling)} indir-bindir = ${formatTL(example.total)} + KDV.`,
  },
  {
    question: "Yüküm paletli gelmek zorunda mı?",
    answer:
      `Hayır. Paletsiz ya da dökme gelen yükü elle indirir, paletlere dizer ve öyle stoklarız: ${formatTL(palletPrices.manualUnloadPerPallet)} / palet. ` +
      "Depolama ücreti, yükünüzün oluşturduğu palet sayısı üzerinden hesaplanır.",
  },
  {
    question: "Asgari süre, tutar ya da palet sayısı var mı?",
    answer:
      "Hayır. Asgari aylık tutar ve palet taahhüdü yoktur; tek palet de depolayabilirsiniz. Paletleriniz kaç gün kalırsa o kadar ödersiniz.",
  },
  {
    question: "Depolama hizmeti veren firmayı seçerken nelere bakılır?",
    answer:
      "Fiyatın neye göre hesaplandığına (palet, metrekare ya da sabit aylık bedel), asgari tutar ve taahhüt olup olmadığına, indirme ve yükleme bedelinin ayrı yazılıp yazılmadığına, " +
      "stok kaydının nasıl tutulduğuna ve deponun ürününüze uygun olup olmadığına bakın.",
  },
  {
    question: "Ürünlerim depoda güvende mi?",
    answer:
      "Depoda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Ürünleriniz, mücbir sebepler dışında, sözleşmeyle alış fiyatı üzerinden koruma altındadır.",
    // Aynı soru-cevap ana sayfada işaretli; arama motorları yinelenen soru-cevabın tek sayfada işaretlenmesini ister.
    structuredData: false,
  },
  {
    question: "Nakliye ve gümrük işlemlerini de yapıyor musunuz?",
    answer:
      "Nakliye ve gümrük bu hizmete dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.",
  },
  {
    question: "Fatura ve ödeme nasıl işler?",
    answer:
      "Ay içindeki hizmetler takip eden ayın başında faturalanır; ödeme en geç o ayın 10'unda yapılır. Fiyatlar KDV hariçtir.",
    // Aynı soru-cevap Fiyatlar sayfasında işaretli.
    structuredData: false,
  },
];

const primaryButton =
  "bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition";
const secondaryButton =
  "bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition";
const textLink = "text-secondary underline underline-offset-2";

const HizmetlerPage = () => (
  <div className="pt-24 pb-16">
    <JsonLd data={breadcrumbSchema([{ name: "Hizmetler", path: "/hizmetler" }])} />
    <JsonLd data={serviceListSchema(services, "/hizmetler")} />
    <JsonLd data={faqPageSchema(faqs)} />
    <Container>
      {/* Giriş */}
      <section className="text-center mb-16">
        <SectionTitle>
          <h1 className="mb-6">Firmalar İçin Lojistik Depolama Hizmeti</h1>
        </SectionTitle>
        <div className="text-lg text-foreground-accent max-w-3xl mx-auto space-y-4 mb-8">
          <p>
            PaletDepo, firmaların yükünü İstanbul Esenyurt&apos;taki depoda palet üzerinde saklar; indirir,
            yükler ve stok kaydını tutar.
          </p>
          <p>
            Yükünüzün paletli gelmesi gerekmez: dökme gelen yükü paletlere indirir, öyle stoklarız.
          </p>
          <p>
            Ücret palet başına ve günlük hesaplanır. Asgari aylık tutar ve palet taahhüdü yoktur.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/rezervasyon" className={primaryButton}>
            Rezervasyon Yap
          </Link>
          <Link href="/iletisim" className={secondaryButton}>
            Fiyat Teklifi Al
          </Link>
        </div>
      </section>

      {/* Hizmetler */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Verdiğimiz Hizmetler</h2>
        </SectionTitle>
        <ul className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <li key={service.title} className="bg-hero-background rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-base text-foreground-accent mb-3">{service.text}</p>
              <p className="text-base font-semibold">{service.price}</p>
            </li>
          ))}
        </ul>
        <p className="max-w-3xl mx-auto mt-6 text-center text-foreground-accent">
          Fiyatlar KDV hariçtir. Ayrıntılar:{" "}
          <Link href="/fiyatlar" className={textLink}>
            palet depolama fiyatları
          </Link>
          .
        </p>
      </section>

      {/* Ürünler */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Hangi Ürünler Depolanır?</h2>
        </SectionTitle>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">Kabul edilenler</h3>
            <ul className="space-y-2 text-foreground-accent">
              {acceptedGoods.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2.5 w-2 h-2 bg-primary rounded-full shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-gray-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-3">Kabul edilmeyenler</h3>
            <ul className="space-y-2 text-foreground-accent">
              {notAcceptedGoods.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2.5 w-2 h-2 bg-gray-400 rounded-full shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Süreç */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Hizmet Nasıl İşler?</h2>
        </SectionTitle>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* İlgili sayfalar */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Size Uygun mu?</h2>
        </SectionTitle>
        <ul className="max-w-3xl mx-auto space-y-4">
          <li>
            <span className="font-semibold">Depo kiralamayı düşünüyorsanız:</span>{" "}
            <span className="text-foreground-accent">
              bina kiralamak ile palet başı depolamanın farkını{" "}
              <Link href="/depo-kiralama" className={textLink}>
                depo kiralama
              </Link>{" "}
              sayfasında karşılaştırdık.
            </span>
          </li>
          <li>
            <span className="font-semibold">Deponun yerini merak ediyorsanız:</span>{" "}
            <span className="text-foreground-accent">
              depomuz İstanbul Avrupa Yakası&apos;nda, Esenyurt&apos;tadır; adres, çalışma saatleri ve
              araç girişi için{" "}
              <Link href="/esenyurt-depolama" className={textLink}>
                Esenyurt deposu
              </Link>{" "}
              sayfasına bakabilirsiniz.
            </span>
          </li>
          <li>
            <span className="font-semibold">E-ticaret satıcısıysanız:</span>{" "}
            <span className="text-foreground-accent">
              siparişlerinizin toplanıp kargolanmasını da istiyorsanız bu hizmeti{" "}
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

      {/* Sık sorulan sorular */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Lojistik Depolama Hakkında Sık Sorulan Sorular</h2>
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

export default HizmetlerPage;
