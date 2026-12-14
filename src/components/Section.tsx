import SectionTitle from "./SectionTitle";

interface Props {
    id: string;
    title: string;
    description: string;
    /** Sayfanın ana başlığıysa "h1"; varsayılan "h2". Görünüm aynıdır. */
    headingLevel?: "h1" | "h2";
}

const Section: React.FC<React.PropsWithChildren<Props>> = ({ id, title, description, headingLevel = "h2", children }: React.PropsWithChildren<Props>) => {
    const Heading = headingLevel;
    return (
        <section id={id} className="py-10 lg:py-20">
            {title && (
                <SectionTitle>
                    <Heading className="text-center mb-4">{title}</Heading>
                </SectionTitle>
            )}
            {description && <p className="mb-12 text-center">{description}</p>}
            {/* Başlıksız bölümde eski boşluk korunur (boş h2 ve p yerine) */}
            {!title && !description && <div className="mb-12" aria-hidden="true" />}
            {children}
        </section>
    )
}

export default Section
