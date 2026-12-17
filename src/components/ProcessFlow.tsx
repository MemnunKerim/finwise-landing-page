'use client';
import { processSteps } from "@/data/process";
import { buttonClass } from "./buttonStyles";
import { headingSizes } from "./SectionTitle";
import clsx from "clsx";

export default function ProcessFlow() {
  return (
    <div>
      {/* Başlık */}
      <div className="text-center max-w-2xl mx-auto mb-10 md:mb-16">
        <h2 className={headingSizes.h2}>PaletDepo Nasıl Çalışır?</h2>
        <p className="mt-4 text-gray-600">
          Depolama sürecinizi 4 basit adımda tamamlayın.
        </p>
      </div>

      {/* Adımlar */}
      <div className="flex flex-col md:grid md:grid-cols-4 gap-7 md:gap-12 relative">
        {processSteps.map((step, idx) => (
          <div key={step.id} className="flex items-start gap-4 text-left md:block">
            {/* Daire + numara */}
            <div className="shrink-0 w-10 h-10 md:w-14 md:h-14 flex items-center justify-center
                            text-black bg-primary rounded-full text-base md:text-xl font-bold md:mb-4">
              {step.id}
            </div>

            <div>
              {/* Icon: yalnız geniş ekranda */}
              <step.icon className="hidden md:block w-10 h-10 text-accent mb-4" />

              {/* Başlık */}
              <h3 className="text-xl font-semibold mb-1 md:mb-2">{step.title}</h3>

              {/* Açıklama */}
              <p className="text-gray-600">{step.desc}</p>
            </div>

            {/* Ok çizgisi – sadece md ve üstü */}
            {idx < processSteps.length - 1 && (
              <div
                className={clsx(
                  "hidden md:block absolute top-7 h-0.5 bg-gray-300",
                  idx === 0 && "left-[calc(25%+1rem)] right-[75%]",
                  idx === 1 && "left-[calc(50%+1rem)] right-[50%]",
                  idx === 2 && "left-[calc(75%+1rem)] right-[25%]"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center mt-10 md:mt-16">
        <a
          href="/rezervasyon"
          className={buttonClass("primary")}
        >
          Depo Rezervasyonu Yap
        </a>
      </div>
    </div>
  );
}
