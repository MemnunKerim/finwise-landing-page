import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import FaqList from "@/components/FaqList";
import Image from "next/image";
import Link from "next/link";
import { BsLightningCharge, BsGeoAlt, BsCashCoin, BsShieldLock, BsCheck2 } from "react-icons/bs";
import { buttonClass } from "@/components/buttonStyles";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/structuredData";
import { pageMetadata } from "@/lib/seo";
import { warehouse } from "@/data/warehouse";
import { IFAQ } from "@/types";

/*
 * Depo tektir (Esenyurt). Bu sayfa hangi ilçe ve illerden palet kabul edildiğini anlatır;
 * ilçeler ayrı şube gibi okunmasın diye kart kart değil, üç grup hâlinde yazılır.
 * Adres ve saatler warehouse.ts dosyasından gelir.
 */
export const metadata = pageMetadata({
  title: "İstanbul'da Palet Depolama: Depomuz Esenyurt'ta | PaletDepo",
  description: "PaletDepo'nun tek deposu İstanbul Esenyurt'ta. Beylikdüzü, Avcılar, Büyükçekmece ve öteki ilçelerden gelen paletleri bu depoda kabul ediyoruz.",
  keywords: "istanbul palet depo, esenyurt depo, büyükçekmece lojistik, beylikdüzü palet, avcılar depolama",
  path: "/bolgeler",
});

// Deponun kendisiyle ilgili bilgiler (hepsi tek adres için geçerlidir)
const depotFacts = [
  `Hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday} açık`,
  "Mesai dışında rezervasyonla giriş-çıkış",
  "TIR girişi ve yandan indirme",
  "Forkliftle indirme ve yükleme",
  "7 gün 24 saat güvenlik",
  "Alarm ve kamera sistemi",
  "Tek palet de kabul edilir",
  "Asgari aylık tutar yok",
  "Palet başı günlük ücret",
];

// Paletlerin geldiği yerler: depo değil, yükün çıkış noktası
const origins = [
  {
    title: "Yakın ilçeler",
    text: "Beylikdüzü, Avcılar, Büyükçekmece, Küçükçekmece ve Başakşehir'den gelen paletleri Esenyurt'taki depomuzda kabul ediyoruz. Bu ilçelerde ayrı bir depomuz yoktur.",
  },
  {
    title: "İstanbul'un öteki ilçeleri",
    text: "Kadıköy, Beşiktaş, Şişli ve diğer ilçelerden paletlerinizi getirebilirsiniz.",
  },
  {
    title: "Çevre iller",
    text: "Tekirdağ, Kocaeli ve Çanakkale'den gelen paletleri kabul ediyoruz.",
  },
];

const faqs: IFAQ[] = [
  {
    question: "Başka ilçede ya da ilde deponuz var mı?",
    answer:
      "Hayır. PaletDepo'nun tek deposu İstanbul Esenyurt'tadır; başka ilçede ya da ilde depomuz yoktur. İstanbul'un bütün ilçelerinden ve çevre illerden gelen paletleri bu depoda kabul ediyoruz.",
  },
  {
    question: "Beylikdüzü, Avcılar ya da Büyükçekmece'den palet getirebilir miyim?",
    answer:
      "Evet. Bu ilçelerden gelen paletleri Esenyurt'taki depomuzda kabul ediyoruz; bu ilçelerde ayrı bir depomuz yoktur.",
  },
  {
    question: "İstanbul dışından palet kabul ediyor musunuz?",
    answer:
      "Evet. Tekirdağ, Kocaeli, Çanakkale ve öteki illerden gelen paletleri Esenyurt'taki depomuzda kabul ediyoruz. Nakliye depolama fiyatlarına dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.",
  },
];

const textLink = "text-secondary underline underline-offset-2";

const BolgelerPage = () => {
  return (
    <div className="pt-24 pb-16">
      <JsonLd data={breadcrumbSchema([{ name: "Hizmet Alanları", path: "/bolgeler" }])} />
      <JsonLd data={faqPageSchema(faqs)} />
      <Container>
        {/* Giriş */}
        <section className="text-center mb-16">
          <SectionTitle>
            <h1 className="mb-6">İstanbul&apos;da Palet Depolama: Depomuz Esenyurt&apos;ta</h1>
          </SectionTitle>
          <p className="text-lg text-foreground-accent max-w-3xl mx-auto mb-8">
            PaletDepo&apos;nun tek deposu Esenyurt&apos;tadır; başka ilçede ya da ilde depomuz yoktur.
            İstanbul&apos;un bütün ilçelerinden ve çevre illerden gelen paletleri bu depoda kabul ediyoruz.
          </p>
          <p className="text-foreground-accent max-w-3xl mx-auto mb-8">
            Depo adresi, çalışma saatleri ve araç girişi:{" "}
            <Link href="/esenyurt-depolama" className={textLink}>
              Esenyurt deposu
            </Link>
          </p>

          {/* Konum Görseli */}
          <div className="max-w-5xl mx-auto mb-12">
            <Image
              src="/images/warehouse-hero.webp"
              alt="İstanbul Esenyurt Palet Depo"
              width={800}
              height={400}
              className="rounded-xl shadow-lg mx-auto"
            />
          </div>
        </section>

        {/* Tek depo */}
        <section className="mb-16">
          <SectionTitle>
            <h2 className="text-center mb-4">Tek Depo: Esenyurt</h2>
          </SectionTitle>
          <p className="text-center text-foreground-accent max-w-3xl mx-auto mb-8">
            Palet depolama ve öteki depo hizmetleri yalnız bu adreste verilir.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-hero-background rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-2">Adres</h3>
              <address className="not-italic text-foreground-accent">{warehouse.fullAddress}</address>
              <a
                href={warehouse.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${textLink} inline-block mt-2`}
              >
                Google Haritalar&apos;da aç
              </a>
            </div>
            <div className="bg-hero-background rounded-xl p-6 md:col-span-2">
              <h3 className="text-xl font-semibold mb-3">Depoda</h3>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-foreground-accent">
                {depotFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-2">
                    <BsCheck2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Paletlerin geldiği yerler */}
        <section className="mb-16">
          <SectionTitle>
            <h2 className="text-center mb-4">Nerelerden Palet Kabul Ediyoruz?</h2>
          </SectionTitle>
          <p className="text-center text-foreground-accent max-w-3xl mx-auto mb-8">
            Yükünüzün nereden geldiğinin önemi yoktur; depoya ulaşan paletler kabul edilir.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {origins.map((origin) => (
              <div key={origin.title} className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="text-xl font-semibold mb-2">{origin.title}</h3>
                <p className="text-foreground-accent">{origin.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-foreground-accent max-w-3xl mx-auto mb-6">
              Listede olmayan ilçe ve illerden gelen paletleri de kabul ediyoruz. Nakliye depolama
              fiyatlarına dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/rezervasyon" className={buttonClass("primary")}>
                Rezervasyon Yap
              </Link>
              <Link href="/iletisim" className={buttonClass("secondary")}>
                Fiyat Teklifi Al
              </Link>
            </div>
          </div>
        </section>

        {/* Sık sorulan sorular */}
        <section className="mb-16">
          <SectionTitle>
            <h2 className="text-center mb-8">Depo Konumu Hakkında Sık Sorulan Sorular</h2>
          </SectionTitle>
          <FaqList
            items={faqs}
            className="w-full max-w-3xl mx-auto border-b"
            defaultOpenIndex={0}
            keepAnswersInPage
          />
        </section>

        {/* Avantajlar */}
        <section className="bg-hero-background rounded-xl p-8">
          <SectionTitle>
            <h2 className="text-center mb-8">Neden PaletDepo?</h2>
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <BsLightningCharge className="w-8 h-8 text-secondary mb-3 mx-auto" aria-hidden="true" />
              <h3 className="font-semibold mb-2">Hızlı Erişim</h3>
              <p className="text-sm text-gray-600">Çalışma saatlerinde paletlerinizi aynı gün çıkarabilirsiniz</p>
            </div>
            
            <div className="text-center">
              <BsGeoAlt className="w-8 h-8 text-secondary mb-3 mx-auto" aria-hidden="true" />
              <h3 className="font-semibold mb-2">Merkezi Konum</h3>
              <p className="text-sm text-gray-600">TEM ve E-5&apos;e yakın stratejik lokasyon</p>
            </div>
            
            <div className="text-center">
              <BsCashCoin className="w-8 h-8 text-secondary mb-3 mx-auto" aria-hidden="true" />
              <h3 className="font-semibold mb-2">Adil Fiyat</h3>
              <p className="text-sm text-gray-600">Sadece depoladığınız palet için ödeme</p>
            </div>
            
            <div className="text-center">
              <BsShieldLock className="w-8 h-8 text-secondary mb-3 mx-auto" aria-hidden="true" />
              <h3 className="font-semibold mb-2">Güvenli Depolama</h3>
              <p className="text-sm text-gray-600">7/24 güvenlik, alarm ve kamera; ürünler sözleşmeyle koruma altında</p>
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
};

export default BolgelerPage;
