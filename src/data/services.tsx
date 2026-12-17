// PaletDepo – ana sayfadaki "PaletDepo Ne Sunuyor?" kartları
import { BsGraphUpArrow, BsTruck, BsBoxSeam } from "react-icons/bs";
import { IService } from "@/types";

export const services: IService[] = [
  {
    /* 1. Dijital Depo Yönetimi */
    title: "Dijital Depo Yönetimi",
    description:
      "Kendi geliştirdiğimiz depo yönetim sistemi (WMS) ile paletlerinizi müşteri panelinden izleyin.",
    icon: <BsGraphUpArrow className="w-6 h-6" />,
    items: [
      { title: "Canlı Stok Takibi", description: "Depodaki paletlerinizi ve lokasyonlarını panelden görün." },
      { title: "Hareket Geçmişi", description: "Her giriş ve çıkış, tarih ve saatiyle panelde listelenir." },
      { title: "Palet Ayrıntıları", description: "Her paletin içeriğini ve barkodunu panelden görüntüleyin." },
      // "Günlük Ücret ve Fatura" maddesi avantajlardaki "Hesabınız Panelde" ile aynı şeyi söylüyordu; orada birleşti.
    ],
  },

  {
    /* 2. Sevkiyat Hazırlığı */
    title: "Sevkiyat Hazırlığı (TIR / Konteyner)",
    description:
      "Biriken paletler, sevkiyata hazır TIR ya da konteyner birim yükü hâline getirilir; sayım ve hasar kontrolünden sonra aracınıza yüklenir.",
    icon: <BsTruck className="w-6 h-6" />,
    items: [
      { title: "Palet Konsolidasyonu", description: "Farklı paletler tek sevkiyat için birleştirilir." },
      { title: "Sayım & Kontrol", description: "Yüklemeden önce adet ve hasar kontrolü yapılır." },
      { title: "Araca Yükleme", description: "Paletler forkliftle aracınıza yüklenir." },
    ],
  },

  {
    /* 3. Paletleme ve Güçlendirme */
    title: "Paletleme ve Palet Güçlendirme",
    description:
      "Elleçleme hizmetleri: dökme gelen ürünler paletlenir, köşebent ve streç ile güçlendirilir, plastik çemberle sabitlenir.",
    icon: <BsBoxSeam className="w-6 h-6" />,
    items: [
      { title: "Paletleme", description: "Yükünüz paletli gelmek zorunda değil; dökme gelen ürünleri paletlere dizip stokluyoruz." },
      { title: "Köşebent & Streç", description: "Karton köşebent + streç film ile yük stabilitesi artırılır." },
      { title: "Çemberleme", description: "Plastik çember ve kelepçe ile palet bütünlüğü sağlanır." },
    ],
  },
];
