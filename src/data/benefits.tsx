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
      "Palet bazında kiralama modeli sayesinde talep dalgalanmalarında alan sorununuz ortadan kalkar. İhtiyaç duyduğunuz kadar depolama kullanır, iş yoğunluğunuza göre anında ölçeklenirsiniz.",
    imageSrc: "/images/benefit-flexibility.jpg", // 16:9 veya dikey depo raf fotoğrafı
    imageAlt: "Raflı depoda koli yüklü palet taşıyan forklift",
    bullets: [
      {
        title: "Günlük / Haftalık / Aylık Seçenekler",
        description:
          "Sabit kira kontratlarına gerek kalmadan gün, hafta veya ay bazında depolama.",
        icon: <BsClockHistory className="w-6 h-6 text-accent" />,
      },
      {
        title: "Anında Rezervasyon",
        description: "Online panel üzerinden dakikalar içinde depo alanınızı ayırtın.",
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
      "Kullanılmayan metrekareler için ödeme yapmayın. Sadece depolanan palet adedi ve süre üzerinden faturalandırma ile maliyetlerinizi %30'a varan oranlarda azaltın.",
    imageSrc: "/images/benefit-finance.jpg", // 16:9 veya dikey depo raf fotoğrafı
    imageAlt: "Depoda tabletten rapor inceleyen yetkili, arkada forklift ve paletli raflar",
    bullets: [
      {
        title: "Kullandığın Kadar Öde",
        description: "Boş alan maliyeti yok; şeffaf palet başı fiyatlandırma.",
        icon: <BsPiggyBank className="w-6 h-6 text-accent" />,
      },
      {
        title: "Tahmini Bütçe",
        description:
          "Panelde kalan gün sayısı ve ödenecek tutarı anlık görebilirsiniz.",
        icon: <BsGraphUp className="w-6 h-6 text-accent" />,
      },
      {
        title: "Tek Fatura Kolaylığı",
        description:
          "Elleçleme ve depolama giderleri tek faturada birleşir, muhasebe kolaylaşır.",
        icon: <HiOutlineClipboardCheck className="w-6 h-6 text-accent" />,
      },
    ],
  },
  {
    /* — 3. Güvenlik & Operasyon — */
    title: "Güvenlik ve Operasyonel Mükemmellik",
    description:
      "Depomuzda 7 gün 24 saat güvenlik vardır; deponun tamamı alarm sistemi ve kameralarla korunur. Eğitimli personel ile palet kabul, sayım ve çapraz kontroller standart süreçlere göre yapılır.",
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
        description: "Palet hareketleri anlık olarak WMS'e işlenir, hatasız envanter.",
        icon: <HiOutlineClipboardCheck className="w-6 h-6 text-accent" />,
      },
      {
        title: "%99 Operasyonel Süreç Başarısı",
        description: "Teslim alma / çıkarma SLA'larımız sektörde lider.",
        icon: <BsGraphUp className="w-6 h-6 text-accent" />,
      },
    ],
  },
];
