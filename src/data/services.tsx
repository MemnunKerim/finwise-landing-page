// PaletDepo – Hizmetler / Çözümler
import { BsGraphUpArrow, BsBoxSeam, BsFillGearFill } from "react-icons/bs";
import { MdOutlineQrCodeScanner } from "react-icons/md";
import { IBenefit } from "@/types";          // BenefitSection zaten IBenefit bekliyor

export const services: IBenefit[] = [
  {
    /* 1. Dijital Depo Yönetimi */
    title: "Dijital Depo Yönetimi",
    description:
      "Kendi geliştirdiğimiz depo yönetim sistemi (WMS) ile paletlerinizi müşteri panelinden izleyin.",
    imageSrc: "/images/service-digital.jpg",              // sağ kolon resim için
    imageAlt: "Canlı stok takibi: depoda tabletten stok grafiğine bakan görevli çizimi",
    bullets: [
      {
        title: "Canlı Stok Takibi",
        description: "Depodaki paletlerinizi ve lokasyonlarını panelden görün.",
        icon: <BsGraphUpArrow className="w-6 h-6 text-accent" />,
      },
      {
        title: "Hareket Geçmişi",
        description: "Her giriş ve çıkış, tarih ve saatiyle panelde listelenir.",
        icon: <MdOutlineQrCodeScanner className="w-6 h-6 text-accent" />,
      },
      {
        title: "Palet Ayrıntıları",
        description: "Her paletin içeriğini ve barkodunu panelden görüntüleyin.",
        icon: <BsBoxSeam className="w-6 h-6 text-accent" />,
      },
      {
        title: "Günlük Ücret ve Fatura",
        description: "Günlük depolama ücreti palet hareketlerinden otomatik hesaplanır; faturalarınızı ve cari hesabınızı panelden izlersiniz.",
        icon: <BsFillGearFill className="w-6 h-6 text-accent" />,
      },
    ],
  },

  {
    /* 2. Birim Yük Haline Getirme */
    title: "Sevkiyat Hazırlığı (TIR / Konteyner)",
    description:
      "Biriken paletler, sevkiyata hazır TIR ya da konteyner birim yükü hâline getirilir; sayım ve hasar kontrolünden sonra aracınıza yüklenir.",
    imageSrc: "/images/service-unitload.jpg",             // sol kolon resim
    imageAlt: "Sevkiyat hazırlığı: forkliftle paletleri TIR'a hazırlayan görevli çizimi",
    bullets: [
      { title: "Palet Konsolidasyonu", description: "Farklı paletler tek sevkiyat için birleştirilir.", icon: <BsBoxSeam className="w-6 h-6 text-accent" /> },
      { title: "Sayım & Kontrol",   description: "Yüklemeden önce adet ve hasar kontrolü yapılır.",   icon: <BsGraphUpArrow className="w-6 h-6 text-accent" /> },
      { title: "Araca Yükleme", description: "Paletler forkliftle aracınıza yüklenir.",     icon: <BsFillGearFill className="w-6 h-6 text-accent" /> },
    ],
  },

  {
    /* 3. Elleçleme & Güçlendirme */
    title: "Paletleme ve Palet Güçlendirme",
    description:
      "Elleçleme hizmetleri: dökme gelen ürünler paletlenir, köşebent ve streç ile güçlendirilir, plastik çemberle sabitlenir.",
    imageSrc: "/images/service-handling.jpg",             // sağ kolon resim
    imageAlt: "Paletleme ve palet güçlendirme (elleçleme): paleti streç filmle saran görevli çizimi",
    bullets: [
      { title: "Paletleme",     description: "Yükünüz paletli gelmek zorunda değil; dökme gelen ürünleri paletlere dizip stokluyoruz.",         icon: <BsBoxSeam className="w-6 h-6 text-accent" /> },
      { title: "Köşebent & Streç", description: "Karton köşebent + streç film ile yük stabilitesi artırılır.", icon: <BsGraphUpArrow className="w-6 h-6 text-accent" /> },
      { title: "Çemberleme",    description: "Plastik çember ve kelepçe ile palet bütünlüğü sağlanır.",       icon: <BsFillGearFill className="w-6 h-6 text-accent" /> },
    ],
  },
];
