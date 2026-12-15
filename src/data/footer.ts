import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    address:string;
    socials: ISocials;
} = {
    subheading: "Palet bazında esnek depolama, elleçleme ve dijital envanter yönetimi.",
      quickLinks: [
    { text: "Ana Sayfa", url: "/" },
    { text: "Hizmetler", url: "/#hizmetler" },
    { text: "Fiyatlar", url: "/#fiyatlar" },
    { text: "Depo Kiralama", url: "/depo-kiralama" },
    { text: "SSS", url: "/#faq" },
    { text: "Blog", url: "/blog" },
    { text: "Hizmet Bölgeleri", url: "/bolgeler" },
    { text: "Esenyurt Deposu", url: "/esenyurt-depolama" },
    { text: "İletişim", url: "/iletisim" },
    { text: "Rezervasyon", url: "/rezervasyon" },
  ],
    email: 'selam@paletdepo.com',
    telephone: "+90 212 758 42 14",
    address: "Zafer Mah. 118.Sk. No 10 Esenyurt / İstanbul  MEMNUN DEPO ",
    // PaletDepo, Memnun Depo'nun markasıdır; sosyal hesaplar Memnun Depo'nundur.
    // (Twitter/X hesabı olmadığı için simgesi kaldırıldı.)
    socials: {
        facebook: 'https://www.facebook.com/p/Memnun-Depo-61564830910189/',
        linkedin: 'https://www.linkedin.com/company/memnun-depo/',
        instagram: 'https://www.instagram.com/memnun_depo/',
    }
}