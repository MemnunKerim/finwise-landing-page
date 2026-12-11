import Section from "@/components/Section";
import Container from "@/components/Container";
import Pricing from "@/components/Pricing/Pricing";
import { formatTL, palletPrices } from "@/data/palletPrices";

export const metadata = {
  title: "Fiyatlar – PaletDepo",
  description: `Palet depolama ${formatTL(palletPrices.storagePerPalletDay)} / palet / gün, indir-bindir ${formatTL(palletPrices.handlingPerPallet)} / palet. Asgari aylık tutar ve palet taahhüdü yok.`,
  alternates: {
    canonical: "https://www.paletdepo.com/fiyatlar",
  },
};

const FiyatlarPage = () => (
  <Container className="pt-24 pb-16">
    <Section
      id="pricing"
      title="Palet Depolama Fiyatları"
      description="Kaç palet, kaç gün depolarsanız o kadar ödersiniz."
    >
      <Pricing />
    </Section>
  </Container>
);

export default FiyatlarPage;
