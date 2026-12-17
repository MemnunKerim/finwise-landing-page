import CTA from "@/components/CTA";
import Container from "@/components/Container";
import { ctaDetails } from "@/data/cta";
import { pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/structuredData";

export const metadata = pageMetadata({
  title: "İletişim ve Teklif Formu – PaletDepo, Esenyurt İstanbul",
  description: `Palet depolama için teklif alın: formu doldurun, sizi arayalım. Telefon ${ctaDetails.phone}, e-posta ${ctaDetails.email}. Depomuz İstanbul Esenyurt'ta.`,
  path: "/iletisim",
});
/*  const IletisimPage = () => (
    <div className="pt-24 pb-16 max-w-xl mx-auto text-center space-y-6">
      <h1 className="text-4xl font-bold">İletişim</h1>
      <p className="text-foreground-accent">
        Depolama ihtiyaçlarınız için bize ulaşın.
      </p>
      <a
        href="https://wa.me/905379527145"
        className="inline-block bg-accent text-white py-3 px-6 rounded-full"
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp ile Yaz
      </a>
      <p>
        <strong>Telefon:</strong> <a href="tel:+902127584214">0 (212) 758 42 14</a>
        <br />
        <strong>E‑posta:</strong> <a href="mailto:info@paletdepo.com">info@paletdepo.com</a>
      </p>
    </div>
  );
  */
const IletisimPage = () => (
  <>
    {/* Kapsayıcının dışında durur: içindeki öğe aralığını (space-y) etkilemesin. */}
    <JsonLd data={breadcrumbSchema([{ name: "İletişim", path: "/iletisim" }])} />
    <Container className="pt-12 pb-16 text-center space-y-6">
      <CTA headingLevel="h1" />
    </Container>
  </>
);

  export default IletisimPage;
  