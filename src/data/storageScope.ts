/*
 * Depoya kabul edilen ve edilmeyen yükler.
 * Hizmetler sayfası ve /llms.txt buradan okur; liste değişince yalnız burası güncellenir.
 */
export const acceptedGoods = [
  "Paletli kuru yük",
  "Paletsiz ya da dökme gelen, paletlenebilen kuru yük (paletlere indirilip stoklanır)",
  "Gümrük işlemleri tamamlanmış ithal ürünler",
  "Standart dışı ölçüdeki paletler (palet eşdeğerine çevrilerek)",
];

export const notAcceptedGoods = [
  "Soğuk zincir ürünleri",
  "Tehlikeli kimyasallar",
  "Takviye edici gıdalar",
  "Gümrük işlemi bitmemiş yük (depomuz gümrüklü antrepo değildir)",
];
