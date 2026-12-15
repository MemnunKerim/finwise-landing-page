
 import Container from "@/components/Container";
 import SectionTitle from "@/components/SectionTitle";
 import ReservationForm from "@/components/ReservationForm";
 import FaqList from "@/components/FaqList";
 import { IFAQ } from "@/types";
 import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
 import { pageMetadata } from "@/lib/seo";
 import JsonLd from "@/components/JsonLd";
 import { breadcrumbSchema, faqPageSchema } from "@/lib/structuredData";
 import { BsShieldCheck, BsClock, BsHeadset, BsPhone, BsWhatsapp, BsEnvelope } from "react-icons/bs";
 
 export const metadata = pageMetadata({
   title: "Palet Depolama Rezervasyonu: Depoda Yer Ayırtın – PaletDepo",
   description:
     "Esenyurt'taki depomuzda paletleriniz için yer ayırtın. Palet sayısını, başlangıç tarihini ve süreyi yazın; sizi arayıp giriş gününü birlikte planlayalım.",
   keywords: "palet rezervasyon, depo rezervasyon, esenyurt depo, palet depolama rezervasyonu",
   path: "/rezervasyon",
 });
 
 // Fiyat listesindeki örnekle aynı: 10 palet, 30 gün
 const example = estimatePalletCost(10, 30);

 const reservationFaqs: IFAQ[] = [
   {
     question: "Ücret Nasıl Hesaplanır?",
     answer:
       `Depolama ${formatTL(palletPrices.storagePerPalletDay)} / palet / gün; her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. ` +
       `İndir-bindir ${formatTL(palletPrices.handlingPerPallet)} / palet; giriş ve çıkış için tek bedeldir, girişte bir kez alınır. ` +
       `Örnek: ${example.pallets} palet, ${example.days} gün = ${formatTL(example.storage)} depolama + ${formatTL(example.handling)} indir-bindir = ${formatTL(example.total)} + KDV. ` +
       "Fiyatlar KDV hariçtir.",
   },
   {
     question: "Ne Kadar Sürede Başlayabilirim?",
     answer: "Talebiniz bize ulaşınca sizi arar, giriş gününü ve saatini birlikte planlarız.",
   },
   {
     question: "Asgari Palet Sayısı ya da Taahhüt Var mı?",
     answer: "Asgari aylık tutar ve palet taahhüdü yoktur; palet sayınız azaldıkça depolama bedeli de düşer.",
   },
   {
     question: "Ödeme Nasıl Yapılır?",
     answer: "Ay içindeki hizmetler takip eden ayın başında faturalanır; ödeme en geç o ayın 10'unda yapılır.",
   },
   {
     question: "Hangi Ürünleri Depolayabilirim?",
     answer:
       "Depomuz kapalı, kuru ve oda sıcaklığındadır; paletli ya da paletlenebilen kuru yük kabul edilir. " +
       "Soğuk zincir ürünleri, tehlikeli kimyasallar ve takviye edici gıdalar kabul edilmez. " +
       "Depomuz gümrüklü antrepo değildir; gümrük işlemleri tamamlanmış ürün kabul edilir.",
   },
   {
     question: "Paletim Standart Değilse?",
     answer:
       "Standart palet 80 × 120 cm, yükseklik en fazla 170 cm'dir. Standart dışı palet, ölçüsüne göre palet eşdeğerine çevrilir; " +
       "örneğin 100 × 120 cm palet 1,25 palet sayılır.",
   },
   {
     question: "Ürünlerim Paletsiz Gelirse?",
     answer:
       `Yükünüzün paletli gelmesi gerekmez. Paletsiz ya da dökme gelen yükü elle indirir, paletlere dizer ve öyle stoklarız: ${formatTL(palletPrices.manualUnloadPerPallet)} / palet. ` +
       `Bu paletlerin çıkışında forkliftle yükleme ${formatTL(palletPrices.forkliftMovePerPallet)} / palet alınır.`,
   },
   {
     question: "Nakliye Hizmeti Var mı?",
     answer: "Nakliye ve gümrük bu fiyatlara dahil değildir; ihtiyacınız olursa iş ortaklarımıza yönlendirebiliriz.",
   },
 ];

 const RezervasyonPage = () => {
   return (
     <div className="pt-24 pb-16">
       <JsonLd data={breadcrumbSchema([{ name: "Rezervasyon", path: "/rezervasyon" }])} />
       <JsonLd data={faqPageSchema(reservationFaqs)} />
       <Container>
         {/* Hero Section */}
         <section className="text-center mb-12">
           <SectionTitle>
             <h1 className="mb-6">Palet Depo Rezervasyonu</h1>
           </SectionTitle>
           <p className="text-lg text-foreground-accent max-w-2xl mx-auto mb-8">
             Depolama ihtiyaçlarınız için hızlı ve güvenli rezervasyon yapın. 
             Formda verdiğiniz bilgiler doğrultusunda size en uygun çözümü sunacağız.
           </p>
           
           {/* Feature Highlights */}
           <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
             <div className="flex flex-col items-center text-center p-4">
               <BsShieldCheck className="w-8 h-8 text-secondary mb-3" />
               <h3 className="font-semibold mb-2">Güvenli Depolama</h3>
               <p className="text-sm text-foreground-accent">7/24 güvenlik, alarm ve kamera; ürünler sözleşmeyle koruma altında</p>
             </div>
             <div className="flex flex-col items-center text-center p-4">
               <BsClock className="w-8 h-8 text-secondary mb-3" />
               <h3 className="font-semibold mb-2">Hızlı Başlangıç</h3>
               <p className="text-sm text-foreground-accent">Giriş gününü birlikte planlarız</p>
             </div>
             <div className="flex flex-col items-center text-center p-4">
               <BsHeadset className="w-8 h-8 text-secondary mb-3" />
               <h3 className="font-semibold mb-2">Uzman Destek</h3>
               <p className="text-sm text-foreground-accent">Özel müşteri temsilcisi</p>
             </div>
           </div>
         </section>
 
         {/* Reservation Form */}
         <ReservationForm />
 
         {/* Contact Information */}
         <section className="mt-16 text-center">
           <div className="bg-hero-background rounded-xl p-8">
             <h3 className="text-xl font-semibold mb-4">Hemen İletişime Geçmek İstiyor musunuz?</h3>
             <p className="text-foreground-accent mb-6">
               Acil rezervasyon ihtiyaçlarınız için doğrudan bizi arayabilirsiniz.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <a 
                 href="tel:+902127584214" 
                 className="bg-primary hover:bg-primary-accent text-black font-semibold px-6 py-3 rounded-full transition"
               >
               <BsPhone className="inline mr-2" /> 0 (212) 758 42 14

               </a>
               <a 
                 href="https://wa.me/905379527145" 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition"
               >
               <BsWhatsapp className="inline mr-2 text-green-600" /> WhatsApp ile Yaz
               </a>
               <a 
                 href="mailto:rezervasyon@paletdepo.com"
                 className="bg-white hover:bg-gray-200 text-gray-900 font-semibold border border-gray-200 px-6 py-3 rounded-full transition"
               >
                <BsEnvelope className="inline mr-2" /> E-posta Gönder
               </a>
             </div>
           </div>
         </section>
 
         {/* FAQ Section */}
         <section className="mt-16">
           <SectionTitle>
             <h2 className="text-center mb-8">Rezervasyon Hakkında</h2>
           </SectionTitle>
           <FaqList
             items={reservationFaqs}
             className="w-full max-w-3xl mx-auto border-b"
             defaultOpenIndex={0}
             keepAnswersInPage
           />
         </section>
       </Container>
     </div>
   );
 };
 
 export default RezervasyonPage;