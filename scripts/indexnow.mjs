#!/usr/bin/env node
/*
 * IndexNow: değişen sayfaları Bing'e bildirir. Bing, bildirimi IndexNow'a katılan
 * öteki arama motorlarıyla paylaşır (bkz. https://www.indexnow.org/documentation).
 *
 * Kullanım (depo kökünden):
 *   node scripts/indexnow.mjs --dry-run         göndermez; ne gideceğini yazar
 *   node scripts/indexnow.mjs                   site haritasındaki bütün sayfalar
 *   node scripts/indexnow.mjs /fiyatlar /blog   yalnız verilen sayfalar
 *
 * Elle çalıştırılır; derlemeye bağlı değildir. Yalnız içeriği değişen sayfalar için ve
 * değişiklik yayına girdikten sonra çalıştırın: gereksiz bildirim spam sayılabilir.
 *
 * Anahtar public/<anahtar>.txt dosyasıdır (adı ve içeriği aynı). Betik önce bu dosyanın
 * yayında olduğunu doğrular; yayında değilse hiçbir şey göndermez.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://www.paletdepo.com";
const HOST = new URL(SITE).host;

// Yalnız test için: yayındaki site ve Bing yerine yerel adresler verilebilir.
const fetchFrom = process.env.INDEXNOW_SITE || SITE;
const endpoint = process.env.INDEXNOW_ENDPOINT || "https://www.bing.com/indexnow";

const RESPONSES = {
  200: "bildirim alındı",
  202: "bildirim alındı; anahtar doğrulaması bekliyor",
  400: "istek biçimi geçersiz",
  403: "anahtar geçersiz (dosya bulunamadı ya da içeriği anahtarla aynı değil)",
  422: "adresler bu siteye ait değil ya da anahtar kurala uymuyor",
  429: "çok sık bildirim (spam sayıldı)",
};

const fail = (message) => {
  console.error(`HATA: ${message}`);
  process.exit(1);
};

const get = async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000), redirect: "manual" });
  return { status: response.status, body: await response.text() };
};

// Anahtar: public klasöründe adı ile içeriği aynı olan <32 onaltılık hane>.txt dosyası
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const keys = readdirSync(publicDir)
  .filter((name) => /^[0-9a-f]{32}\.txt$/.test(name))
  .map((name) => name.replace(/\.txt$/, ""))
  .filter((name) => readFileSync(join(publicDir, `${name}.txt`), "utf8").trim() === name);
if (keys.length !== 1) fail(`public klasöründe tek bir anahtar dosyası olmalı; bulunan: ${keys.length}`);
const key = keys[0];
const keyLocation = `${SITE}/${key}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const paths = args.filter((arg) => arg !== "--dry-run");
const unknown = paths.filter((path) => !path.startsWith("/"));
if (unknown.length) fail(`sayfa yolu "/" ile başlamalı: ${unknown.join(", ")}`);

// Bildirilebilecek adresler: yayındaki site haritası
const sitemap = await get(`${fetchFrom}/sitemap.xml`);
if (sitemap.status !== 200) fail(`site haritası okunamadı (${sitemap.status})`);
const known = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (!known.length || !known.every((url) => new URL(url).host === HOST)) fail("site haritasında beklenmeyen adres var");

const urlList = paths.length ? paths.map((path) => `${SITE}${path === "/" ? "" : path}`) : known;
const missing = urlList.filter((url) => !known.includes(url));
if (missing.length) fail(`site haritasında olmayan adres: ${missing.join(", ")}`);

// Anahtar dosyası yayında mı? (Bing bu dosyayı okuyup doğrular.)
const liveKey = await get(`${fetchFrom}/${key}.txt`);
const keyIsLive = liveKey.status === 200 && liveKey.body.trim() === key;

const payload = { host: HOST, key, keyLocation, urlList };
console.log(`Anahtar dosyası: ${keyLocation} → ${keyIsLive ? "yayında" : `yayında değil (${liveKey.status})`}`);
console.log(`Bildirilecek ${urlList.length} adres:`);
urlList.forEach((url) => console.log(`  ${url}`));

if (dryRun) {
  console.log("Deneme: hiçbir şey gönderilmedi.");
  process.exit(0);
}
if (!keyIsLive) fail("anahtar dosyası yayında değil; önce değişikliği yayına alın. Hiçbir şey gönderilmedi.");

const response = await fetch(endpoint, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(30000),
});
const meaning = RESPONSES[response.status] || "beklenmeyen yanıt";
console.log(`${new URL(endpoint).host} yanıtı: ${response.status} (${meaning})`);
process.exit(response.status === 200 || response.status === 202 ? 0 : 1);
