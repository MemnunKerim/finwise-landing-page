"use client";
import Image from "next/image";
import { logos, whiteLogos } from "@/data/logos";

const Logos: React.FC = () => (
  <section id="logos" className="pt-2 pb-14 lg:pt-4 lg:pb-24 bg-background">
    <p className="text-lg font-medium text-center">
      Güvenen <span className="text-secondary">100+</span> Türkiye geneli müşteri
    </p>

    <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-6 md:gap-y-8 place-items-center max-w-5xl mx-auto">
      {logos.map((name) => (
        <Image
          key={name}
          src={`/logos/${name}.png`}
          alt={`${name} logo`}
          width={140}
          height={40}
          className={`h-8 md:h-10 w-auto max-w-full object-contain
                     grayscale opacity-60
                     hover:grayscale-0 hover:opacity-100
                     transition${whiteLogos.includes(name) ? " invert" : ""}`}
        />
      ))}
    </div>
  </section>
);

export default Logos;
