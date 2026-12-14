import { siteDetails } from "@/data/siteDetails";

// Google Analytics 4 yalnız ziyaretçi çerez penceresinde "Kabul et" derse çalışır
// (CookieConsent). O ana kadar Google'dan hiçbir şey yüklenmez, Google'a hiçbir
// şey gönderilmez. Reklam izinleri her durumda kapalıdır.
const measurementId = siteDetails.googleAnalyticsId;

export type AnalyticsConsent = "granted" | "denied";

const CONSENT_KEY = "pd-analytics-consent";
// Kayıtlı tercih bir yıl sonra yeniden sorulur.
const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

// Alt bilgideki "Çerez tercihleri" düğmesi pencereyi bu olayla yeniden açar.
export const OPEN_CONSENT_EVENT = "pd:open-cookie-consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Kök düzende, pencereden önce satır içi çalışır: tercih kayıtlıysa <html>'i
// işaretler, globals.css de sunucu HTML'indeki pencereyi ilk çizimden önce gizler.
export const consentStateScript = `try{var c=JSON.parse(localStorage.getItem("${CONSENT_KEY}"));if(c&&(c.choice==="granted"||c.choice==="denied")&&Date.now()-c.at<${CONSENT_MAX_AGE_MS})document.documentElement.setAttribute("data-analytics-consent",c.choice)}catch(e){}`;

export function readConsent(): AnalyticsConsent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    if (
      (saved?.choice === "granted" || saved?.choice === "denied") &&
      Date.now() - saved.at < CONSENT_MAX_AGE_MS
    ) {
      return saved.choice;
    }
  } catch {
    // Depolama kapalı ya da okunamıyor: yeniden sorulur.
  }
  return null;
}

export function saveConsent(choice: AnalyticsConsent) {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() }));
  } catch {
    // Depolama kapalı: tercih sayfa yenilenene kadar geçerli.
  }
}

// GA'nın belgelenmiş kapatma anahtarı; gtag.js göndermeden önce buna bakar.
function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, boolean>)[`ga-disable-${measurementId}`] = disabled;
}

let started = false;

export function startAnalytics() {
  if (!measurementId) return;
  setDisabled(false);
  if (started) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    return;
  }
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js dizi değil, arguments nesnesinin kendisini bekler.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  document.addEventListener("click", trackContactClick, true);
}

// Google'ın bu sitede yazdığı çerezleri siler: _ga, _ga_<kimlik> (Analytics) ve
// _gcl_* (Ads). Eski kurulum bunları onay sormadan yazıyordu; o ziyaretçilerde
// de kalmasın diye onay verilmediği sürece her açılışta çağrılır.
// Çerezler kayıtlı alan adına (.paletdepo.com) yazıldığı için her düzey denenir.
export function clearAnalyticsCookies() {
  const labels = window.location.hostname.split(".");
  const domains = labels.slice(0, -1).map((_, i) => labels.slice(i).join("."));
  document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_") || name.startsWith("_gcl_"))
    .forEach((name) => {
      document.cookie = `${name}=; Max-Age=0; path=/`;
      domains.forEach((domain) => {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
      });
    });
}

// GA'yı durdurur ve çerezlerini siler. gtag bu sayfada yüklendiyse true döner:
// kapatma anahtarı yalnız GA4 mülkünü susturur; GA4'e bağlı Google Ads hedefi
// sayfa yenilenene kadar bildirim göndermeyi sürdürür. Çağıran sayfayı yeniler.
export function stopAnalytics(): boolean {
  if (!measurementId) return false;
  setDisabled(true);
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  clearAnalyticsCookies();
  return started;
}

// GA4 olayı gönderir; ziyaretçi onay verene kadar hiçbir şey yapmaz.
export function trackEvent(name: string, params?: Record<string, string>) {
  window.gtag?.("event", name, params);
}

// Telefon, e-posta ve WhatsApp bağlantıları üst menüye, alt bilgiye ve sayfalara
// dağılmış durumda; tek dinleyici hepsini bildirir.
function trackContactClick(event: MouseEvent) {
  const href =
    (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? "";
  if (href.startsWith("tel:")) trackEvent("phone_click");
  else if (href.startsWith("mailto:")) trackEvent("email_click");
  else if (href.startsWith("https://wa.me/")) trackEvent("whatsapp_click");
}
