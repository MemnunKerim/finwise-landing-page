"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  type AnalyticsConsent,
  OPEN_CONSENT_EVENT,
  clearAnalyticsCookies,
  readConsent,
  saveConsent,
  startAnalytics,
  stopAnalytics,
} from "@/lib/analytics";

// Analytics onayını bir kez sorar; GA4 yalnız "Kabul et"ten sonra başlar.
// Pencere sunucu HTML'indedir, sayfayla birlikte çizilir: sonradan beliren pencere
// kısa sayfalarda en büyük çizim (LCP) olup sayfayı yavaş gösterir. Tercih
// kayıtlıysa consentStateScript ilk çizimden önce gizler, bu bileşen de kaldırır.
export default function CookieConsent() {
  const [state, setState] = useState<"initial" | "open" | "closed">("initial");

  useEffect(() => {
    const saved = readConsent();
    if (saved === "granted") startAnalytics();
    else clearAnalyticsCookies();
    setState(saved === null ? "open" : "closed");

    const reopen = () => setState("open");
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (state === "closed") return null;

  const choose = (choice: AnalyticsConsent) => {
    saveConsent(choice);
    if (choice === "granted") startAnalytics();
    else if (stopAnalytics()) {
      // Kabul ettikten sonra vazgeçildi: yüklü etiket ancak yenilemeyle tamamen susar.
      window.location.reload();
      return;
    }
    setState("closed");
  };
  // İki seçenek aynı görünür: reddetmek kabul etmek kadar kolay olmalı.
  const buttonClass =
    "inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-foreground px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-foreground hover:text-white";

  // Telefonda WhatsApp düğmesinin üstünde, geniş ekranda sol altta durur.
  // data-nosnippet: pencere her sayfanın HTML'inin başında; Google bu metni arama
  // sonucundaki açıklama olarak kullanmasın.
  return (
    <section
      aria-label="Çerez tercihi"
      data-nosnippet=""
      data-initial={state === "initial" ? "" : undefined}
      className="pd-cookie-consent fixed inset-x-3 bottom-24 z-[10000] rounded-2xl border border-gray-200 bg-white p-4 shadow-lg sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md"
    >
      <p className="text-sm leading-5 text-foreground-accent">
        Sitemizi nasıl kullandığınızı ölçmek için Google Analytics çerezlerini
        kullanmak istiyoruz. Reddederseniz analiz çerezi kullanılmaz.{" "}
        <Link
          href="/gizlilik-politikasi"
          className="font-semibold text-foreground underline underline-offset-2"
        >
          Gizlilik politikası
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose("denied")} className={buttonClass}>
          Reddet
        </button>
        <button type="button" onClick={() => choose("granted")} className={buttonClass}>
          Kabul et
        </button>
      </div>
    </section>
  );
}
