import { IFAQ } from "@/types";
import { formatTL, palletPrices } from "./palletPrices";
import { warehouse } from "./warehouse";

export const faqs: IFAQ[] = [
{
    question: "Minimum kaç palet depolayabilirim?",
    answer:
      "PaletDepo’da minimum depo limiti yoktur. Tek bir palet dahi depolayabilir, ihtiyacınız arttıkça kapasiteyi anında yükseltebilirsiniz."
  },
  {
    question: "Depo rezervasyonumu nasıl oluştururum?",
    answer:
      "Web sitemizdeki Rezervasyon formunu doldurabilir veya iletişim bilgilerinizi bırakarak ekibimizin sizinle aynı gün içinde iletişime geçmesini sağlayabilirsiniz."
  },
  {
    question: "Paletlerime mesai saatleri dışında erişebilir miyim?",
    answer:
      `Evet, önceden rezervasyonla. Depomuz hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday} saatlerinde açıktır. ${warehouse.hours.outsideNote}`
  },
  {
    question: "Fiyatlandırma nasıl hesaplanıyor?",
    answer:
      `Depolama ${formatTL(palletPrices.storagePerPalletDay)} / palet / gün; her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. ` +
      `İndir-bindir ${formatTL(palletPrices.handlingPerPallet)} / palet; giriş ve çıkış için tek bedeldir, girişte bir kez alınır. ` +
      "Ay içindeki hizmetler takip eden ayın başında faturalanır. Fiyatlar KDV hariçtir."
  },
  {
    question: "Ürünlerim depoda güvende mi?",
    answer:
      "Depoda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Ürünleriniz, mücbir sebepler dışında, sözleşmeyle alış fiyatı üzerinden koruma altındadır."
  },
/*  {
    question: "API veya ERP entegrasyonu mümkün mü?",
    answer:
      "MERN tabanlı WMS’imiz REST API desteği sağlar. Stok verilerinizi kendi ERP veya lojistik yönetim sisteminize gerçek zamanlı aktarabilirsiniz."
  },*//*
    {
    question: "Esenyurt dışındaki bölgelere hizmet veriyor musunuz?",
    answer:
      "Evet! Esenyurt merkezli depomuza dünyanın her bölgesinden malzemeler kabul ediyoruz."
  },*/
  {
    question: "Deponuza nasıl ulaşım sağlanır?",
    answer:
      "Depomuz Esenyurt Zafer Mahallesi'nde, TEM Otoyolu, E-5 karayolu ve Ambarlı Limanı'na çok yakın stratejik konumda. Bu sayede paletlerinize hızlı erişim sağlayabilir ve işlemlerinizi kolayca halledebilirsiniz. Büyükçekmece 15 dk, Beylikdüzü 18 dk, Avcılar 15 dk mesafede.",
    // Yol süreleri teyit bekliyor; teyit edilene kadar makinece okunur veriye alınmaz.
    structuredData: false,
  },/*
  {
    question: "İstanbul dışından da hizmet alabilir miyim?",
    answer:
      "Elbette! Çanakkale, Tekirdağ, Kocaeli, Bursa gibi yakın illerden de müşterilerimiz paletlerini depoluyorlar. İstanbul'un merkezi konumu sayesinde tüm Marmara Bölgesi'ne hizmet veriyoruz."
  },
  {
    question: "Palet depolama sürem dolduğunda ne oluyor?",
    answer:
      "Günlük modelde istediğiniz süre kadar uzatabilirsiniz. Abonelik modelinde ise otomatik yenilenir. Paletlerinizi almak istediğinizde 24 saat önceden haber vermeniz yeterli."
  },
  {
    question: "Hangi tür paletler kabul ediliyor?",
    answer:
      "Standart EURO (80x120 cm) ve American (100x120 cm) paletleri kabul ediyoruz. Ahşap, plastik, metal palet türlerinin hepsi depolanabilir. Özel boyutlar için önceden bilgi vermeniz yeterli."
  },*/
  {
    question: "Esenyurt'ta başka depo alternatifi var mı?",
    answer:
      "Esenyurt'ta birçok depo var ancak PaletDepo günlük palet bazında hizmet veren nadir işletmelerden. Çoğu depo büyük alan kiralaması yapar, biz ise sadece ihtiyacınız kadar palet depolama imkanı sunuyoruz.",
    // Karşılaştırma iddiası teyit bekliyor; teyit edilene kadar makinece okunur veriye alınmaz.
    structuredData: false,
  },
  {
    question: "Depodaki paletlerimi kaç gün önceden haber vererek alabilirim?",
    answer:
      `Çalışma saatlerinde (hafta içi ${warehouse.hours.weekdays}, cumartesi ${warehouse.hours.saturday}) aynı gün çıkış yapabilirsiniz. ${warehouse.hours.outsideNote}`
  },
];