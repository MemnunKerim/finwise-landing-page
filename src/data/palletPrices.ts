/*
 * Palet depolama fiyatları (TL, KDV hariç).
 * Sitede fiyat gösteren her yer bu dosyadan okur; rakam değişince yalnız burası güncellenir.
 */
export const palletPrices = {
  /** Depolama: TL / palet / gün. Her gün depoda fiilen bulunan palet sayısı üzerinden. */
  storagePerPalletDay: 40,
  /** İndir-bindir: TL / palet. Forkliftle indirme + yükleme için tek bedel, girişte bir kez. */
  handlingPerPallet: 350,
  /** Forkliftle yalnız indirme ya da yalnız yükleme: TL / palet. */
  forkliftMovePerPallet: 175,
  /** Paletsiz ya da dökme gelen yükün elle indirilip paletlenmesi: TL / palet. */
  manualUnloadPerPallet: 400,
  /** Palet streçleme (isteğe bağlı): TL / palet. Streç malzemesi dahil. */
  stretchWrapPerPallet: 250,
  /** Barkod etiketi (isteğe bağlı): TL / etiket. */
  barcodeLabelEach: 5,
  /** Bu sayının üzerindeki talepte kesin fiyat teklifle bildirilir. */
  quoteAbovePallets: 100,
} as const;

export interface PalletCostEstimate {
  pallets: number;
  days: number;
  storage: number;
  handling: number;
  total: number;
}

const wholePositive = (value: number): number =>
  Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;

/** Standart palet için tahmini tutar (KDV hariç): depolama + indir-bindir. */
export const estimatePalletCost = (palletCount: number, plannedDays: number): PalletCostEstimate => {
  const pallets = wholePositive(palletCount);
  const days = wholePositive(plannedDays);
  const storage = pallets * days * palletPrices.storagePerPalletDay;
  const handling = pallets * palletPrices.handlingPerPallet;
  return { pallets, days, storage, handling, total: storage + handling };
};

/** 15500 -> "15.500 TL" */
export const formatTL = (amount: number): string => `${amount.toLocaleString("tr-TR")} TL`;
