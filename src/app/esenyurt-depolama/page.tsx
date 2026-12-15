import Link from "next/link";

import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import FaqList from "@/components/FaqList";
import { IFAQ } from "@/types";
import { formatTL, palletPrices } from "@/data/palletPrices";
import { warehouse } from "@/data/warehouse";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structuredData";

/*
 * Deponun kendisini anlatan sayfa: adres, çalışma saatleri, araç girişi.
 * "esenyurt depolama", "esenyurt depo", "esenyurt kiralık depo" aramaları için.
 * Saatler ve adres warehouse.ts dosyasından, fiyatlar palletPrices.ts dosyasından gelir.
 */

const storagePrice = `${formatTL(palletPrices.storagePerPalletDay)} / palet / gün`;
const handlingPrice = `${formatTL(palletPrices.handlingPerPallet)} / palet`;

export const metadata = pageMetadata({
  title: "Esenyurt Depolama: Depo Adresi, Saatler ve TIR Girişi – PaletDepo",
  description: `Esenyurt'taki depomuz: ${warehouse.streetAddress}. Hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday}. TIR depoya girer; palet depolama ${storagePrice}.`,
  keywords:
    "esenyurt depolama, esenyurt depo, depo esenyurt, esenyurt kiralık depo, kıraç kiralık depo, haramidere depo",
  path: "/esenyurt-depolama",
});

const faqs: IFAQ[] = [
  {
    question: "Depo Esenyurt'un neresinde?",
    answer:
      `Depomuz ${warehouse.fullAddress} adresindedir; E-5 (D100) ile TEM otoyolu arasında, Ambarlı Limanı'na yakın bir konumdadır.`,
  },
  {
    question: "Depoya TIR girebiliyor mu?",
    answer:
      "Evet. TIR depoya girer; yandan indirme de yapılabilir. Paletler forkliftle indirilir; paletsiz ya da dökme gelen yük elle indirilip paletlere dizilir.",
  },
  {
    question: "Çalışma saatleri nedir, mesai dışında giriş yapılır mı?",
    answer:
      `Depomuz hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday} saatlerinde açıktır. ${warehouse.hours.outsideNote}`,
  },
  {
    question: "Depoda güvenlik nasıl sağlanıyor?",
    answer:
      "Depoda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Ürünleriniz, mücbir sebepler dışında, sözleşmeyle alış fiyatı üzerinden koruma altındadır.",
  },
  {
    question: "Esenyurt'ta depolama fiyatı ne kadar?",
    answer:
      `Depolama ${storagePrice}; her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. İndir-bindir ${handlingPrice}; girişte bir kez alınır. ` +
      "Asgari aylık tutar ve palet taahhüdü yoktur. Fiyatlar KDV hariçtir.",
  },
  {
    question: "Esenyurt dışındaki firmalar da depoyu kullanabilir mi?",
    answer:
      "Evet. Yükünüzün nereden geldiğinin önemi yoktur; depoya ulaşan paletler kabul edilir. Nakliye bu fiyatlara dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.",
  },
  {
    question: "Depoyu görmeye gelebilir miyim?",
    answer: "Evet. Gelmeden önce arayın; depoyu birlikte gezelim.",
  },
];

const primaryButton =
  "bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition";
const secondaryButton =
  "bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition";
const textLink = "text-secondary underline underline-offset-2";

const EsenyurtDepolamaPage = () => (
  <div className="pt-24 pb-16">
    <JsonLd data={breadcrumbSchema([{ name: "Esenyurt Deposu", path: "/esenyurt-depolama" }])} />
    <JsonLd data={faqPageSchema(faqs)} />
    <Container>
      {/* Giriş */}
      <section className="text-center mb-16">
        <SectionTitle>
          <h1 className="mb-6">Esenyurt&apos;ta Depolama: Depomuzun Adresi, Saatleri ve Araç Girişi</h1>
        </SectionTitle>
        <div className="text-lg text-foreground-accent max-w-3xl mx-auto space-y-4 mb-8">
          <p>
            PaletDepo&apos;nun deposu İstanbul Avrupa Yakası&apos;nda, Esenyurt&apos;tadır. Firmaların
            yükünü burada palet üzerinde, palet başı günlük ücretle depoluyoruz; yükün paletli gelmesi
            gerekmez.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/rezervasyon" className={primaryButton}>
            Rezervasyon Yap
          </Link>
          <a href={warehouse.mapUrl} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
            Haritada Aç
          </a>
        </div>
      </section>

      {/* Depo bilgileri */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Depo Bilgileri</h2>
        </SectionTitle>
        <dl className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-hero-background rounded-xl p-6">
            <dt className="manrope text-xl font-semibold mb-2">Adres</dt>
            <dd className="text-base text-foreground-accent">
              <address className="not-italic">{warehouse.fullAddress}</address>
              <a
                href={warehouse.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} inline-block mt-2`}
              >
                Google Haritalar&apos;da aç
              </a>
            </dd>
          </div>
          <div className="bg-hero-background rounded-xl p-6">
            <dt className="manrope text-xl font-semibold mb-2">Çalışma saatleri</dt>
            <dd className="text-base text-foreground-accent space-y-1">
              <p>Hafta içi: {warehouse.hours.weekdays}</p>
              <p>Cumartesi: {warehouse.hours.saturday}</p>
              <p className="pt-1">{warehouse.hours.outsideNote}</p>
            </dd>
          </div>
          <div className="bg-hero-background rounded-xl p-6">
            <dt className="manrope text-xl font-semibold mb-2">Araç girişi</dt>
            <dd className="text-base text-foreground-accent">
              TIR depoya girer; yandan indirme de yapılabilir. Paletler forkliftle indirilir ve
              yüklenir; dökme gelen yük elle indirilip paletlenir.
            </dd>
          </div>
          <div className="bg-hero-background rounded-xl p-6">
            <dt className="manrope text-xl font-semibold mb-2">İletişim</dt>
            <dd className="text-base text-foreground-accent space-y-1">
              <p>
                Telefon:{" "}
                <a href={`tel:${warehouse.phoneHref}`} className={textLink}>
                  {warehouse.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a href={warehouse.whatsappUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                  mesaj yazın
                </a>
              </p>
              <p>
                E-posta:{" "}
                <a href={`mailto:${warehouse.email}`} className={textLink}>
                  {warehouse.email}
                </a>
              </p>
            </dd>
          </div>
        </dl>
      </section>

      {/* Hizmetler */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Depoda Verilen Hizmetler</h2>
        </SectionTitle>
        <div className="max-w-3xl mx-auto space-y-4 text-foreground-accent">
          <p>
            Depo kapalı, kuru ve oda sıcaklığındadır; paletli ya da paletlenebilen kuru yük kabul edilir.
            Yükün paletli gelmesi gerekmez: dökme gelen yük paletlere indirilip stoklanır.
            Palet depolama {storagePrice}, indir-bindir {handlingPrice} (her palet için girişte bir kez).
            Asgari aylık tutar ve palet taahhüdü yoktur.
          </p>
          <p>
            Paletleme, palet güçlendirme, sevkiyat hazırlığı ve stok takibi için{" "}
            <Link href="/hizmetler" className={textLink}>
              hizmetler
            </Link>{" "}
            sayfasına, tüm liste için{" "}
            <Link href="/fiyatlar" className={textLink}>
              palet depolama fiyatları
            </Link>{" "}
            sayfasına bakabilirsiniz.
          </p>
        </div>
      </section>

      {/* Kiralık depo arayanlar */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Esenyurt&apos;ta Kiralık Depo Arayanlar İçin</h2>
        </SectionTitle>
        <div className="max-w-3xl mx-auto space-y-4 text-foreground-accent">
          <p>
            Esenyurt, Kıraç, Haramidere ya da Yakuplu&apos;da kiralık depo arıyorsanız, bina kiralamadan
            önce palet başı depolamayı değerlendirin. Bir binanın tamamına sabit aylık bedel ödemek yerine
            yalnız depoda duran paletleriniz için, kaldıkları gün kadar ödersiniz; forklift, ekip ve stok
            kaydı bizdedir.
          </p>
          <p>
            İki seçeneğin karşılaştırması:{" "}
            <Link href="/depo-kiralama" className={textLink}>
              depo kiralama ile palet başı depolamanın farkı
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Yakın ilçeler */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Hangi İlçelere Yakın?</h2>
        </SectionTitle>
        <div className="max-w-3xl mx-auto space-y-4 text-foreground-accent">
          <p>
            Depo Esenyurt&apos;ta olduğu için komşu ilçelerdeki (Beylikdüzü, Avcılar, Büyükçekmece,
            Başakşehir) firmalara yakındır. İstanbul&apos;un öteki ilçelerinden ve çevre illerden gelen
            yük de kabul edilir.
          </p>
          <p>
            Ayrıntı:{" "}
            <Link href="/bolgeler" className={textLink}>
              hizmet bölgeleri
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sık sorulan sorular */}
      <section className="mb-16">
        <SectionTitle>
          <h2 className="text-center mb-8">Esenyurt Deposu Hakkında Sık Sorulan Sorular</h2>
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
  </div>
);

export default EsenyurtDepolamaPage;
