import Link from "next/link";

import Section from "@/components/Section";
import Container from "@/components/Container";
import Pricing from "@/components/Pricing/Pricing";
import { formatTL, palletPrices } from "@/data/palletPrices";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Palet Depolama Fiyatları: Palet Başı Günlük Ücret – PaletDepo",
  description: `Palet depolama ${formatTL(palletPrices.storagePerPalletDay)} / palet / gün, indir-bindir ${formatTL(palletPrices.handlingPerPallet)} / palet. Asgari aylık tutar ve palet taahhüdü yok.`,
  path: "/fiyatlar",
});

const FiyatlarPage = () => (
  <Container className="pt-24 pb-16">
    <Section
      id="pricing"
      headingLevel="h1"
      title="Palet Depolama Fiyatları"
      description="Kaç palet, kaç gün depolarsanız o kadar ödersiniz."
    >
      <Pricing />
      <p className="mt-8 text-center text-foreground-accent">
        Depo kiralamayı mı düşünüyorsunuz?{" "}
        <Link href="/depo-kiralama" className="text-secondary underline underline-offset-2">
          Depo kiralama ile palet başı depolamanın karşılaştırması
        </Link>
      </p>
    </Section>
  </Container>
);

export default FiyatlarPage;
