import PricingColumn from "./PricingColumn";

import { pricingNote, tiers } from "@/data/pricing";

const Pricing: React.FC = () => {
    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-center">
                {tiers.map((tier) => (
                    <PricingColumn key={tier.name} tier={tier} highlight={tier.highlight ?? false} />
                ))}
            </div>
            <p className="mt-6 text-sm text-foreground-accent text-center">{pricingNote}</p>
        </>
    )
}

export default Pricing
