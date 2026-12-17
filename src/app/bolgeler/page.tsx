import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Image from "next/image";
import Link from "next/link";
import { BsLightningCharge, BsGeoAlt, BsCashCoin, BsShieldLock } from "react-icons/bs";
import { buttonClass } from "@/components/buttonStyles";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";
import { pageMetadata } from "@/lib/seo";
import { warehouse } from "@/data/warehouse";

export const metadata = pageMetadata({
  title: "İstanbul Palet Depo Hizmetleri - Esenyurt, Büyükçekmece, Beylikdüzü | PaletDepo",
  description: "İstanbul'un her bölgesinde palet depolama hizmetleri. Esenyurt merkezli depomuzda Büyükçekmece, Beylikdüzü, Avcılar ve tüm İstanbul'dan paletleri güvenle saklayın.",
  keywords: "istanbul palet depo, esenyurt depo, büyükçekmece lojistik, beylikdüzü palet, avcılar depolama",
  path: "/bolgeler",
});

// Bölge verileri
const regions = [
  {
    name: "Esenyurt",
    description: "Ana depomuzun bulunduğu merkez lokasyon.",
    features: ["Ana Depo Lokasyonu", "Mesai dışında rezervasyonla giriş-çıkış", "TIR girişi ve yandan indirme", "7 gün 24 saat güvenlik"]  },
  {
    name: "Büyükçekmece",
    description: "TEM Otoyolu üzerinden hızlı ulaşım. Paletlerinize kolay erişim.",
    features: ["Kolay Erişim", "Hızlı Ulaşım", `Cumartesi ${warehouse.hours.saturday} açık`, "Güvenli Depolama"]
  },
  {
    name: "Beylikdüzü",
    description: "E-5 ve TEM bağlantısıyla kolay erişim.",
    features: ["Tek palet de kabul edilir", "Palet başı günlük ücret", "Ticari Bölge", "Asgari aylık tutar yok"]
  },
  {
    name: "Avcılar",
    description: "Avcılar'dan gelen paletleri Esenyurt'taki depomuzda kabul ediyoruz.",
    features: ["Forkliftle indirme ve yükleme", "Yerleşim Alanı", "Uygun Fiyatlar", "Alarm ve kamera sistemi"]
  },
  {
    name: "Küçükçekmece",
    description: "Gölün etrafındaki ticari alanlar. Sanayi bölgesi yakını.",
    features: ["Sanayi Yakını", "Ticari Alan", `Hafta içi ${warehouse.hours.weekdays} açık`, "Merkezi Konum"]
  },
  {
    name: "İstanbul Geneli",
    description: "Kadıköy, Beşiktaş, Şişli ve diğer ilçelerden paletlerinizi getirebilirsiniz.",
    features: ["Tüm İlçeler", "Kendi Getirin", "Programlı Erişim", "Toplu Depolama"]
  }
];

const nearbyProvinces = [
  {
    name: "Çanakkale",
    description: "Boğaz geçişi ile ulaşım. Çanakkale'den gelen paletleri kabul ediyoruz."
  },
  {
    name: "Tekirdağ",
    description: "Trakya bölgesi merkezi. Tekirdağ'dan paletleri kabul ediyoruz."
  },
  {
    name: "Kocaeli",
    description: "Sanayi şehri. Kocaeli'den gelen paletleri kabul ediyoruz."
  }
];

const BolgelerPage = () => {
  return (
    <div className="pt-24 pb-16">
      <JsonLd data={breadcrumbSchema([{ name: "Hizmet Alanları", path: "/bolgeler" }])} />
      <Container>
        {/* Hero Section */}
        <section className="text-center mb-16">
          <SectionTitle>
            <h1 className="mb-6">İstanbul Genelinde Palet Depolama Hizmetleri</h1>
          </SectionTitle>
          <p className="text-lg text-foreground-accent max-w-3xl mx-auto mb-8">
            Esenyurt merkezli ana depomuzdan İstanbul&apos;un her köşesine hızlı ve güvenilir 
            palet depolama hizmetleri sunuyoruz. Hangi bölgeden olursanız olun, paletlerinizi güvenle saklayın!
          </p>
          <p className="text-foreground-accent max-w-3xl mx-auto mb-8">
            Depo adresi, çalışma saatleri ve araç girişi:{" "}
            <Link href="/esenyurt-depolama" className="text-secondary underline underline-offset-2">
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

        {/* İstanbul Bölgeleri */}
        <section className="mb-16">
          <SectionTitle>
            <h2 className="text-center mb-12">Hizmet Verdiğimiz İstanbul Bölgeleri</h2>
          </SectionTitle>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {regions.map((region, index) => (
              <div 
                key={region.name}
                className={`bg-white rounded-xl border-2 p-6 hover:shadow-lg transition ${
                  index === 0 ? 'border-primary bg-primary/5' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">{region.name}</h3>
                </div>
                
                <p className="text-gray-600 mb-4">{region.description}</p>
                
                <ul className="space-y-2">
                  {region.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {index === 0 && (
                  <div className="mt-4 text-center">
                    <span className="bg-primary text-black px-3 py-1 rounded-full text-sm font-semibold">
                      ANA DEPO
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Yakın İller */}
        <section className="mb-16">
          <SectionTitle>
            <h2 className="text-center mb-12">İstanbul Dışı Hizmet Bölgeleri</h2>
          </SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {nearbyProvinces.map((province) => (
              <div key={province.name} className="bg-gray-50 rounded-lg p-6 text-center">
                <h3 className="text-lg font-semibold mb-2">{province.name}</h3>
                <p className="text-sm text-gray-600">{province.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <p className="text-foreground-accent mb-4">
              Listelenmeyen bölgelerden de paletlerinizi kabul ediyoruz.
            </p>
            <Link 
              href="/iletisim"
              className={buttonClass("primary")}
            >
              Bölgenizi Sorgulayın
            </Link>
          </div>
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