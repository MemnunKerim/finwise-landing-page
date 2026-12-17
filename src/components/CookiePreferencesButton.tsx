"use client";

import { OPEN_CONSENT_EVENT } from "@/lib/analytics";

// Alt bilgideki bağlantı: çerez penceresini yeniden açar (CookieConsent dinler).
export default function CookiePreferencesButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
      className="py-2.5 md:py-0 underline underline-offset-2 hover:text-foreground"
    >
      Çerez tercihleri
    </button>
  );
}
