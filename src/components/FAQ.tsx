"use client"
import FaqList from "./FaqList";
import SectionTitle from "./SectionTitle";
import { faqs } from "@/data/faq";

const FAQ: React.FC = () => {
    return (
        <section id="faq" className="py-10 lg:py-20">
            <div className="flex flex-col lg:flex-row gap-10">
                <div className="">
                    <p className="hidden lg:block text-foreground-accent">SSS&apos;S</p>
                    <SectionTitle>
                        <h2 className="my-3 !leading-snug lg:max-w-sm text-center lg:text-left">Sıkça Sorulan Sorular</h2>
                    </SectionTitle>
                    <p className="lg:mt-10 text-foreground-accent text-center lg:text-left">
                        Herhangi birşeyi sor!
                    </p>
                    <a href="mailto:selam@paletdepo.com" className="mt-3 block text-xl lg:text-4xl text-secondary font-semibold hover:underline text-center lg:text-left">selam@paletdepo.com</a>
                </div>

                <FaqList items={faqs} keepAnswersInPage />
            </div>
        </section>
    );
};

export default FAQ;