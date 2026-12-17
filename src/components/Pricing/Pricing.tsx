import PricingColumn from "./PricingColumn";

import { pricingNote, tiers } from "@/data/pricing";

interface Props {
    /** Kart adlarının başlık düzeyi. Kartlar H1'in hemen altındaysa "h2"; varsayılan "h3". Görünüm aynıdır. */
    headingLevel?: "h2" | "h3";
}

const Pricing: React.FC<Props> = ({ headingLevel = "h3" }: Props) => {
    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-center max-w-5xl mx-auto">
                {tiers.map((tier) => (
                    <PricingColumn key={tier.name} tier={tier} highlight={tier.highlight ?? false} headingLevel={headingLevel} />
                ))}
            </div>
            <p className="mt-6 text-sm text-foreground-accent text-center">{pricingNote}</p>
        </>
    )
}

export default Pricing
