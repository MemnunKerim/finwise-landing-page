import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing/Pricing";
import FAQ from "@/components/FAQ";
import Logos from "@/components/Logos";
import Benefits from "@/components/Benefits/Benefits";
import Container from "@/components/Container";
import Section from "@/components/Section";
import Stats from "@/components/Stats";
import CTA from "@/components/CTA";
import Services from "@/components/Services";
import ProcessFlow from "@/components/ProcessFlow";
import JsonLd from "@/components/JsonLd";
import { faqs } from "@/data/faq";
import { faqPageSchema } from "@/lib/structuredData";

// Ana sayfa layout.tsx'ten metadata alıyor, ek metadata gerekmez



const HomePage: React.FC = () => {
  return (
    <>
      <JsonLd data={faqPageSchema(faqs)} />
      <Hero />
      <Stats />
     
      <Container>
        {/* Sıra: güven (rakamlar + logolar) → neden → nasıl → fiyat → ek hizmetler (kartlar) → referanslar → sorular → form */}
        <Logos />

        <Benefits />

        <section id="süreç" className="py-10 lg:py-20">
          <ProcessFlow />
        </section>

        <Section
          id="fiyatlar"
          title="Fiyatlar"
          description="Şeffaf, öngörülebilir fiyatlandırma. Sürpriz maliyet yok."
        >
          <Pricing />
        </Section>

        {/* Hizmet kartları fiyatlardan sonra: avantajların hemen altına alınınca fiyatlar telefonda iki ekran aşağı iniyordu. */}
        <Section
          id="hizmetler"
          title="PaletDepo Ne Sunuyor?"
          description="Depolamanın yanında stok takibi, sevkiyat hazırlığı, paletleme ve palet güçlendirme."
        >
          <Services />
        </Section>

        <Section
          id="referanslar"
          title="Müşterilerimiz Ne Diyor?"
          description="PaletDepo ile çalışan şirketlerin deneyimlerini keşfedin."
        >
          <Testimonials />
        </Section>

        <FAQ />

        <CTA />
      </Container>
    </>
  );
};

export default HomePage;
