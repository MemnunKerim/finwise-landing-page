// PaletDepo – Avantajlar (Neden PaletDepo?)
import { IBenefit } from "@/types";
import {
  BsClockHistory,
  BsGraphUp,
  BsShieldCheck,
  BsPiggyBank,
} from "react-icons/bs";
import { HiOutlineLightningBolt, HiOutlineClipboardCheck } from "react-icons/hi";
import { MdOutlineWarehouse } from "react-icons/md";

export const benefits: IBenefit[] = [
  {
    /* — 1. Esneklik — */
    title: "Esnek Depolama ve Hızlı Ölçeklenme",
    description:
      "Depo kiralama yerine palet bazında depolama: talep dalgalandığında alan sorunu yaşamazsınız. İhtiyacınız kadar palet depolar, iş yoğunluğunuza göre palet sayısını artırıp azaltırsınız.",
    imageSrc: "/images/benefit-flexibility.jpg", // 16:9 veya dikey depo raf fotoğrafı
    imageAlt: "Raflı depoda koli yüklü palet taşıyan forklift",
    bullets: [
      {
        title: "Günlük Ücret, Taahhüt Yok",
        description:
          "Sabit kira kontratı gerekmez. Paletleriniz ister birkaç gün ister aylarca kalsın, kaç gün kalırsa o kadar depolama ücreti ödersiniz.",
        icon: <BsClockHistory className="w-6 h-6 text-accent" />,
      },
      {
        title: "Kolay Rezervasyon",
        description: "Rezervasyon formunu doldurun; sizi arayıp giriş gününü birlikte planlayalım.",
        icon: <HiOutlineLightningBolt className="w-6 h-6 text-accent" />,
      },
      {
        title: "Mesai Dışında Giriş-Çıkış",
        description: "Çalışma saatleri dışındaki giriş ve çıkışlar önceden rezervasyonla yapılır; mesai ücretine tabidir.",
        icon: <MdOutlineWarehouse className="w-6 h-6 text-accent" />,
      },
    ],
  },
  {
    /* — 2. Maliyet Avantajı — */
    title: "Maliyet Tasarrufu ve Şeffaf Fiyatlandırma",
    description:
      "Kullanılmayan metrekareler için ödeme yapmayın. Faturalandırma yalnızca depolanan palet adedi ve süre üzerinden yapılır.",
    imageSrc: "/images/benefit-finance.jpg", // 16:9 veya dikey depo raf fotoğrafı
    imageAlt: "Depoda tabletten rapor inceleyen yetkili, arkada forklift ve paletli raflar",
    bullets: [
      {
        title: "Kullandığınız Kadar Ödeyin",
        description: "Boş alan maliyeti yok; şeffaf palet başı fiyatlandırma.",
        icon: <BsPiggyBank className="w-6 h-6 text-accent" />,
      },
      {
        title: "Hesabınız Panelde",
        description:
          "Günlük depolama ücreti palet hareketlerinden otomatik hesaplanır; faturalarınızı ve cari hesabınızı müşteri panelinden izlersiniz.",
        icon: <BsGraphUp className="w-6 h-6 text-accent" />,
      },
      {
        title: "Tek Fatura Kolaylığı",
        description:
          "İndir-bindir (elleçleme) ve depolama tek faturada birleşir; ay içindeki hizmetler takip eden ayın başında faturalanır.",
        icon: <HiOutlineClipboardCheck className="w-6 h-6 text-accent" />,
      },
    ],
  },
  {
    /* — 3. Güvenlik & Operasyon — */
    title: "Güvenli Depo, Kayıtlı Operasyon",
    description:
      "Depomuzda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Giren ve çıkan her palet depo yönetim sistemine kaydedilir.",
    imageSrc: "/images/benefit-security.jpg", // 16:9 veya dikey depo raf fotoğrafı
    imageAlt: "Güvenlik kamerası altında, paletli rafların arasında duran depo görevlisi",
    bullets: [
      {
        title: "7/24 Güvenlik ve Sözleşmeli Koruma",
        description: "Depo alarm sistemi ve kameralarla korunur. Ürünleriniz, mücbir sebepler dışında, sözleşmeyle alış fiyatı üzerinden koruma altındadır.",
        icon: <BsShieldCheck className="w-6 h-6 text-accent" />,
      },
      {
        title: "Barkodlu Takip",
        description: "Palet hareketleri anlık olarak WMS'e işlenir.",
        icon: <HiOutlineClipboardCheck className="w-6 h-6 text-accent" />,
      },
      {
        title: "TIR Girişi",
        description: "TIR depoya girer; yandan indirme de yapılabilir. Paletler forkliftle indirilir.",
        icon: <MdOutlineWarehouse className="w-6 h-6 text-accent" />,
      },
    ],
  },
];
