import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionTitle from "@/components/SectionTitle";
import { siteDetails } from "@/data/siteDetails";
import { defaultShareImage, shareLocale } from "@/lib/seo";

const title = "Sayfa Bulunamadı – PaletDepo";
const description =
  "Aradığınız sayfa bulunamadı. Palet depolama hizmetleri, fiyatlar, rezervasyon ve iletişim sayfalarına buradan ulaşabilirsiniz.";

// Bulunamayan sayfa ana sayfanın canonical adresini ve paylaşım adresini devralmasın.
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: null },
  openGraph: {
    title,
    description,
    siteName: siteDetails.siteName,
    locale: shareLocale,
    type: "website",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [defaultShareImage.url],
  },
};

const links = [
  { href: "/", text: "Ana Sayfa" },
  { href: "/hizmetler", text: "Hizmetler" },
  { href: "/fiyatlar", text: "Fiyatlar" },
  { href: "/rezervasyon", text: "Rezervasyon" },
  { href: "/bolgeler", text: "Hizmet Bölgeleri" },
  { href: "/blog", text: "Blog" },
  { href: "/iletisim", text: "İletişim" },
];

const NotFound = () => (
  <Container className="pt-24 pb-16">
    <section className="text-center max-w-2xl mx-auto py-10 lg:py-20">
      <p className="text-foreground-accent font-semibold mb-3">404</p>
      <SectionTitle>
        <h1 className="mb-6">Aradığınız sayfa bulunamadı</h1>
      </SectionTitle>
      <p className="text-lg text-foreground-accent mb-10">
        Adres değişmiş ya da yanlış yazılmış olabilir. Aşağıdaki sayfalardan devam edebilirsiniz.
      </p>
      <ul className="flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-block px-5 py-2 rounded-full border-2 border-primary font-semibold text-foreground hover:bg-primary transition"
            >
              {link.text}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </Container>
);

export default NotFound;
