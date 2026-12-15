/*
 * Deponun yeri, çalışma saatleri ve iletişim bilgileri.
 * Saat ya da adres değişince yalnız burası güncellenir; sayfa metinleri ve
 * arama motorlarına verilen yapılandırılmış veri (layout.tsx) buradan okur.
 */
export const warehouse = {
  streetAddress: "Zafer Mah. 118. Sk. No 10",
  fullAddress: "Zafer Mah. 118. Sk. No 10, 34513 Esenyurt / İstanbul",
  /** Google İşletme Profili'ndeki harita kaydı. */
  mapUrl: "https://www.google.com/maps?cid=5797753440602576799",
  hours: {
    weekdays: "08:30–18:30",
    saturday: "09:00–13:00",
    outsideNote:
      "Bu saatlerin dışındaki giriş ve çıkışlar önceden rezervasyonla yapılır ve mesai ücretine tabidir.",
    /** schema.org openingHours biçimi */
    schema: ["Mo-Fr 08:30-18:30", "Sa 09:00-13:00"],
  },
  phoneDisplay: "0 (212) 758 42 14",
  phoneHref: "+902127584214",
  whatsappUrl: "https://wa.me/905379527145",
  email: "selam@paletdepo.com",
} as const;
