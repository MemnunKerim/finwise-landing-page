import Link from "next/link";
import { BsCheck2 } from "react-icons/bs";

import { services } from "@/data/services";
import { buttonClass } from "./buttonStyles";

/**
 * Ana sayfa – "PaletDepo Ne Sunuyor?"
 * Üç hizmet, üç kart: simge, ad, tek cümle, üç madde. Ayrıntı /hizmetler sayfasında.
 * Her kart üst ızgaranın dört satırını paylaşır (simge, ad, cümle, maddeler);
 * böylece üç kartta ayırıcı çizgi ve maddeler aynı hizada durur.
 */
export default function Services() {
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-3 max-w-5xl mx-auto">
        {services.map((svc) => (
          <article
            key={svc.title}
            className="grid row-span-4 grid-rows-subgrid gap-y-0 bg-hero-background rounded-xl p-6"
          >
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-black"
            >
              {svc.icon}
            </span>
            <h3 className="mt-4 text-xl font-semibold">{svc.title}</h3>
            <p className="mt-2 text-foreground-accent">{svc.description}</p>

            <ul className="mt-5 space-y-4 border-t border-gray-300 pt-5">
              {svc.items.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <BsCheck2 aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-secondary" />
                  <div>
                    <h4 className="text-base font-semibold">{item.title}</h4>
                    <p className="text-base text-foreground-accent">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link href="/hizmetler" className={buttonClass("secondary")}>
          Tüm Hizmetleri Görün
        </Link>
      </div>
    </>
  );
}
