import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import Benefits from "@/components/Benefits/Benefits";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Palet Depolama Hizmetleri – PaletDepo",
  description:
    "Palet depolama, indir-bindir ve stok takibi hizmetleri. İstanbul Esenyurt'ta palet başı, günlük ücretle depolama; asgari aylık tutar ve taahhüt yok.",
  path: "/hizmetler",
});

const HizmetlerPage = () => (
  <Container className="pt-24 pb-16">
    <SectionTitle>
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Palet Depolama Hizmetlerimiz
      </h1>
    </SectionTitle>
    <Benefits />
  </Container>
);

export default HizmetlerPage;
