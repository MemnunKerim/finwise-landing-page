import { Metadata } from "next";

import Container from "@/components/Container";
import { headingSizes } from "@/components/SectionTitle";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata: Metadata = pageMetadata({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni – PaletDepo",
  description:
    "PaletDepo web sitesinde ve formlarında kişisel verilerin nasıl işlendiğini anlatan gizlilik politikası, KVKK aydınlatma metni ve çerez tercihleri.",
  path: "/gizlilik-politikasi",
});

// Metin, aynı veri sorumlusunun (Memnun Depo) memnundepo.com'daki politikasından
// uyarlanmıştır. "Çerezler ve analitik" bölümü CookieConsent'in davranışını anlatır;
// o davranış değişirse bu bölüm de güncellenmelidir.
const sections = [
  {
    title: "1. Veri sorumlusu",
    body: [
      "Bu politika, Memnun Depo Nakliyat Lojistik San. ve Tic. Ltd. Şti. tarafından işletilen www.paletdepo.com web sitesi, iletişim ve rezervasyon formları, müşteri iletişimi ve ticari bilgilendirme kanalları için hazırlanmıştır. PaletDepo, Memnun Depo'nun palet depolama markasıdır.",
      "Adres: Zafer Mah. 118.Sk. No 10, Esenyurt / İstanbul. E-posta: info@memnundepo.com. Telefon: +90 212 758 42 14.",
    ],
  },
  {
    title: "2. Topladığımız kişisel veriler",
    body: [
      "Ad, soyad, şirket adı, e-posta adresi, telefon numarası, adres, vergi/fatura bilgileri, talep ve mesaj içerikleri, hizmet tercihleriniz, rezervasyon ve operasyonel süreçlere ilişkin bilgiler işlenebilir.",
      "Web sitesi kullanımı sırasında IP adresi, cihaz/tarayıcı bilgisi, çerez ve benzeri teknik kayıtlar, güvenlik logları ve analitik veriler işlenebilir.",
      "WhatsApp, e-posta veya benzeri kanallardan bizimle iletişime geçtiğinizde telefon numaranız, mesaj içeriğiniz, teslim/alındı bilgileri ve ilgili iletişim kayıtları işlenebilir.",
    ],
  },
  {
    title: "3. Verileri hangi amaçlarla işliyoruz?",
    body: [
      "Teklif, rezervasyon, palet depolama, indir-bindir, cari hesap, fatura ve müşteri destek süreçlerini yürütmek.",
      "Müşteri taleplerine yanıt vermek, operasyonel bilgilendirme yapmak, hizmet kalitesini ölçmek ve güvenliği sağlamak.",
      "E-posta ve WhatsApp gibi kanallarla fatura, ödeme, cari hesap, sevkiyat ve operasyonel durum bildirimleri göndermek.",
      "Yasal yükümlülüklerimizi yerine getirmek, muhasebe ve vergi kayıtlarını tutmak, uyuşmazlık halinde haklarımızı korumak.",
    ],
  },
  {
    title: "4. Hukuki sebepler",
    body: [
      "Kişisel veriler; sözleşmenin kurulması veya ifası, hukuki yükümlülüklerin yerine getirilmesi, meşru menfaat, açık rıza ve ilgili mevzuatta öngörülen diğer hukuki sebeplere dayanarak işlenebilir.",
      "Ticari elektronik ileti ve isteğe bağlı pazarlama bildirimleri için gerekli olduğu durumlarda ayrıca onay/rıza alınır.",
    ],
  },
  {
    title: "5. Verileri kimlerle paylaşabiliriz?",
    body: [
      "Verileriniz; hosting, yazılım, e-posta, WhatsApp/Meta, analitik, muhasebe, ödeme, kargo, lojistik ve müşteri destek hizmet sağlayıcılarıyla, sadece ilgili hizmetin yürütülmesi için gerekli ölçüde paylaşılabilir.",
      "Yetkili kamu kurumları, mahkemeler veya düzenleyici merciler tarafından talep edilmesi halinde, yasal yükümlülük kapsamında veri paylaşımı yapılabilir.",
      "Bazı teknoloji sağlayıcıları yurt dışında bulunabileceğinden, veriler teknik hizmet altyapısı kapsamında yurt dışına aktarılabilir.",
    ],
  },
  {
    title: "6. Çerezler ve analitik",
    body: [
      "Web sitemizde zorunlu çerezler ve güvenlik amaçlı teknik kayıtlar kullanılabilir.",
      "Sitenin nasıl kullanıldığını ölçmek için Google Analytics'i yalnız çerez penceresinde onay verirseniz çalıştırırız. Onay vermezseniz analiz çerezi kullanılmaz ve Google Analytics'e veri gönderilmez.",
      "Tercihinizi her sayfanın altındaki “Çerez tercihleri” bağlantısından istediğiniz zaman değiştirebilirsiniz. Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz; ancak bazı özellikler bu durumda beklendiği gibi çalışmayabilir.",
    ],
  },
  {
    title: "7. Saklama süresi",
    body: [
      "Kişisel veriler, işleme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen yasal saklama süreleri kapsamında saklanır.",
      "Saklama amacı sona erdiğinde veriler silinir, yok edilir veya anonim hale getirilir.",
    ],
  },
  {
    title: "8. Haklarınız",
    body: [
      "KVKK madde 11 kapsamındaki haklarınızı kullanmak için info@memnundepo.com adresinden bizimle iletişime geçebilirsiniz.",
      "Başvurunuzda kimliğinizi doğrulamaya yetecek bilgileri ve talebinizin kapsamını belirtmeniz gerekir. Talebiniz mevzuatta öngörülen süreler içinde değerlendirilir.",
    ],
  },
  {
    title: "9. İletişim tercihleri",
    body: [
      "Operasyonel bilgilendirmeler hizmetin yürütülmesi için gönderilebilir. Ticari veya isteğe bağlı bilgilendirmeleri almak istemiyorsanız info@memnundepo.com üzerinden bize ulaşabilirsiniz.",
      "WhatsApp üzerinden iletişim almak istemiyorsanız ilgili mesaj kanalından veya e-posta ile bize bildirimde bulunabilirsiniz.",
    ],
  },
  {
    title: "10. Politika güncellemeleri",
    body: [
      "Bu politika zaman zaman güncellenebilir. Güncel sürüm bu sayfada yayınlandığı tarihten itibaren geçerlidir.",
    ],
  },
];

const GizlilikPolitikasiPage = () => (
  <Container className="pt-28 pb-12 md:pt-32 md:pb-16">
    <JsonLd data={breadcrumbSchema([{ name: "Gizlilik Politikası", path: "/gizlilik-politikasi" }])} />
    <article className="mx-auto max-w-3xl">
      <h1 className={headingSizes.h1}>
        Gizlilik Politikası ve KVKK Aydınlatma Metni
      </h1>
      <p className="mt-4 text-base text-foreground-accent">Son güncelleme: 14.12.2026</p>
      <p className="mt-6 text-foreground-accent">
        Bu sayfa, PaletDepo hizmetleri kapsamında kişisel verilerin hangi
        amaçlarla işlendiğini, kimlerle paylaşılabileceğini ve veri sahiplerinin
        haklarını açıklar.
      </p>

      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold">{section.title}</h2>
            <div className="mt-3 space-y-3 text-foreground-accent">
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  </Container>
);

export default GizlilikPolitikasiPage;
