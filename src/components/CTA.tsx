import { ctaDetails } from "@/data/cta";
import ContactForm from "./ContactForm";
import { headingSizes } from "./SectionTitle";
interface Props {
    /** İletişim sayfasında ana başlık olduğu için "h1"; varsayılan "h2". Görünüm aynıdır. */
    headingLevel?: "h1" | "h2";
}

const CTA: React.FC<Props> = ({ headingLevel = "h2" }: Props) => {
    const Heading = headingLevel;
    return (
        <section id="cta" className="mt-10 mb-5 lg:my-20">
            <div className="relative h-full w-full z-10 mx-auto py-12 sm:py-6">
                <div className="h-full w-full">
                    <div className="rounded-3xl opacity-95 absolute inset-0 -z-10 h-full w-full bg-[#050a02] bg-[linear-gradient(to_right,#12170f_1px,transparent_1px),linear-gradient(to_bottom,#12170f_1px,transparent_1px)] bg-[size:6rem_4rem]">
                        <div className="rounded-3xl absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_600px_at_50%_500px,#1C1C02,transparent)]"></div>
                    </div>

                    <div className="h-full flex flex-col items-center justify-center text-white text-center px-5">
                        <Heading className={`${headingSizes[headingLevel]} mb-4 max-w-2xl`}>{ctaDetails.heading}</Heading>

                        <p className="mx-auto max-w-xl md:px-5">{ctaDetails.subheading}</p>

    {/* Teklif Formu */}
    <div className="w-full max-w-2xl mt-10">
      <ContactForm />
    </div>

   {/* Ek iletişim bilgileri */}
    <p className="mt-4 text-sm text-gray-300">
      Sorularınız için&nbsp;
      <a href={`tel:${ctaDetails.phone.replace(/\s+/g, "")}`} className="underline">
        {ctaDetails.phone}
      </a>{" "}
      numaralı telefondan bizi arayabilir veya&nbsp;
      <a href={`mailto:${ctaDetails.email}`} className="underline">
        {ctaDetails.email}
      </a>
      &nbsp;adresine e‑posta gönderebilirsiniz.
    </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CTA