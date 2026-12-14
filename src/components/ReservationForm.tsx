"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BsCheckLg, 
  BsArrowLeft, 
  BsArrowRight, 
  BsCalendarDate,
  BsBoxSeam,
  BsPerson,
  BsCalculator
} from "react-icons/bs";

import { estimatePalletCost, formatTL, palletPrices } from "@/data/palletPrices";
import { trackEvent } from "@/lib/analytics";

interface ReservationData {
  // Kişisel Bilgiler (Backend ile uyumlu)
  firstName: string;
  lastName: string;
  company: string;
  phone: string;
  email: string;
  
  // Rezervasyon Bilgileri
  palletCount: number;
  plannedDate: string;
  plannedDuration: number; // gün cinsinden
  note: string;
}

const initialData: ReservationData = {
  firstName: "",
  lastName: "",
  company: "",
  phone: "",
  email: "",
  palletCount: 1,
  plannedDate: "",
  plannedDuration: 7,
  note: "",
};

const steps = [
  { id: 1, title: "Kişisel Bilgiler", icon: BsPerson },
  { id: 2, title: "Rezervasyon Detayları", icon: BsBoxSeam },
  { id: 3, title: "Tarih ve Süre", icon: BsCalendarDate },
  { id: 4, title: "Özet ve Onay", icon: BsCalculator },
];

const ReservationForm: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ReservationData>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<"success" | "error" | null>(null);
  const [reservationNo, setReservationNo] = useState("");

  // Toast otomatik kapanma
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const updateFormData = (field: keyof ReservationData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(formData.firstName && formData.lastName && formData.phone && formData.email && formData.company);
      case 2:
        return formData.palletCount > 0;
      case 3:
        return !!(formData.plannedDate && formData.plannedDuration > 0);
      case 4:
        return true; // Özet sayfası, her zaman geçerli
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;
    
    setSubmitting(true);
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reservations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formData,
          palletCount: Number(formData.palletCount),
          plannedDuration: Number(formData.plannedDuration),
        }),
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.message || "Submission failed");
      
      setToast("success");
      trackEvent("generate_lead", { lead_source: "reservation_form" });
      setReservationNo(result.reservationNo || "");
      setFormData(initialData);
      setCurrentStep(1);
    } catch (error) {
      setToast("error");
      console.error("Reservation submission error:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Adım göstergesi */}
      <ol className="relative isolate flex items-start mb-8">
        {steps.map((step, index) => {
          const done = currentStep > step.id;
          const active = currentStep === step.id;
          return (
            <li
              key={step.id}
              aria-current={active ? "step" : undefined}
              className="relative flex-1 flex flex-col items-center"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute top-6 right-1/2 w-full h-0.5 ${
                    currentStep >= step.id ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              )}
              <span className={`relative z-10 flex items-center justify-center w-12 h-12 rounded-full ${
                done || active ? 'bg-primary text-black' : 'bg-hero-background text-gray-500'
              }`}>
                {done ? <BsCheckLg size={22} /> : <step.icon size={22} />}
              </span>
              <span className={`mt-2 px-1 text-xs sm:text-sm text-center ${
                active ? 'font-semibold text-foreground' : 'text-foreground-accent'
              }`}>
                {step.title}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Form Steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-xl border border-gray-200 p-6 md:p-8"
        >
          {currentStep === 1 && <PersonalInfoStep formData={formData} updateFormData={updateFormData} />}
          {currentStep === 2 && <ReservationDetailsStep formData={formData} updateFormData={updateFormData} />}
          {currentStep === 3 && <DateTimeStep formData={formData} updateFormData={updateFormData} />}
          {currentStep === 4 && <SummaryStep formData={formData} />}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition"
        >
          <BsArrowLeft /> Geri
        </button>

        {currentStep < steps.length ? (
          <button
            onClick={nextStep}
            disabled={!validateStep(currentStep)}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-black font-semibold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-accent transition"
          >
            İleri <BsArrowRight />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!validateStep(currentStep) || submitting}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-black font-semibold rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-accent transition"
          >
            {submitting ? 'Gönderiliyor...' : 'Rezervasyonu Oluştur'}
          </button>
        )}
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg px-6 py-3 text-white shadow-lg z-50 ${
          toast === "success" ? "bg-green-600" : "bg-red-600"
        }`}>
          {toast === "success" 
            ? `Rezervasyonunuz oluşturuldu! ${reservationNo ? `Rezervasyon No: ${reservationNo}` : 'En kısa sürede sizinle iletişime geçeceğiz.'}`
            : 'Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.'
          }
        </div>
      )}
    </div>
  );
};

// Step Components
const PersonalInfoStep: React.FC<{
  formData: ReservationData;
  updateFormData: (field: keyof ReservationData, value: string | number) => void;
}> = ({ formData, updateFormData }) => (
  <div className="space-y-6">
    <h3 className="text-2xl font-semibold mb-6">Kişisel ve Şirket Bilgileri</h3>
    
    <div className="grid md:grid-cols-2 gap-4">
      <input
        type="text"
        placeholder="Adınız *"
        value={formData.firstName}
        onChange={(e) => updateFormData('firstName', e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
      <input
        type="text"
        placeholder="Soyadınız *"
        value={formData.lastName}
        onChange={(e) => updateFormData('lastName', e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
    </div>

    <input
      type="text"
      placeholder="Şirket Adı *"
      value={formData.company}
      onChange={(e) => updateFormData('company', e.target.value)}
      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
      required
    />

    <div className="grid md:grid-cols-2 gap-4">
      <input
        type="tel"
        placeholder="Telefon Numaranız *"
        value={formData.phone}
        onChange={(e) => updateFormData('phone', e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
      <input
        type="email"
        placeholder="E-posta Adresiniz *"
        value={formData.email}
        onChange={(e) => updateFormData('email', e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        required
      />
    </div>
  </div>
);

const ReservationDetailsStep: React.FC<{
  formData: ReservationData;
  updateFormData: (field: keyof ReservationData, value: string | number) => void;
}> = ({ formData, updateFormData }) => (
  <div className="space-y-6">
    <h3 className="text-2xl font-semibold mb-6">Rezervasyon Detayları</h3>
    
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium mb-2">Palet Sayısı *</label>
        <input
          type="number"
          min="1"
          value={formData.palletCount}
          onChange={(e) => updateFormData('palletCount', parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          required
        />
        <p className="text-xs text-gray-500 mt-1">Minimum 1 palet</p>
      </div>

      <div className="bg-hero-background rounded-lg p-4">
        <h4 className="font-semibold mb-2">Palet Ölçüsü</h4>
        <p className="text-sm text-foreground-accent">
          Standart palet: 80 × 120 cm, yükseklik en fazla 170 cm<br />
          Maksimum ağırlık: 1000 kg/palet
        </p>
        <p className="text-sm text-foreground-accent mt-2">
          Standart dışı palet, ölçüsüne göre palet eşdeğerine çevrilir; örneğin 100 × 120 cm palet 1,25 palet sayılır.
        </p>
      </div>
    </div>

    <div>
      <label className="block text-sm font-medium mb-2">Ek Notlar</label>
      <textarea
        placeholder="Özel gereksinimleriniz, ürün detayları vb. (isteğe bağlı)"
        value={formData.note}
        onChange={(e) => updateFormData('note', e.target.value)}
        rows={4}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
      />
    </div>
  </div>
);

const DateTimeStep: React.FC<{
  formData: ReservationData;
  updateFormData: (field: keyof ReservationData, value: string | number) => void;
}> = ({ formData, updateFormData }) => {
  // Bugünden itibaren tarih seçimi için minimum tarih
  const today = new Date();
  today.setDate(today.getDate() + 1); // En erken yarın
  const minDate = today.toISOString().slice(0, 10);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-semibold mb-6">Tarih ve Süre Planlaması</h3>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2">Depolama Başlangıç Tarihi *</label>
          <input
            type="date"
            min={minDate}
            value={formData.plannedDate}
            onChange={(e) => updateFormData('plannedDate', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            required
          />
          <p className="text-xs text-gray-500 mt-1">En erken yarın tarihini seçebilirsiniz</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Planlanan Süre (Gün) *</label>
          <select
            value={formData.plannedDuration}
            onChange={(e) => updateFormData('plannedDuration', parseInt(e.target.value))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            required
          >
            <option value="">Süre seçin</option>
            <option value={7}>1 Hafta (7 gün)</option>
            <option value={14}>2 Hafta (14 gün)</option>
            <option value={30}>1 Ay (30 gün)</option>
            <option value={60}>2 Ay (60 gün)</option>
            <option value={90}>3 Ay (90 gün)</option>
            <option value={180}>6 Ay (180 gün)</option>
            <option value={365}>1 Yıl (365 gün)</option>
          </select>
        </div>
      </div>

      <div className="bg-hero-background rounded-lg p-4">
        <h4 className="font-semibold mb-2">Planlama Bilgisi</h4>
        <p className="text-sm text-foreground-accent">
          Seçtiğiniz süre tahmini bir süredir. İhtiyaçlarınıza göre süreyi uzatabilir veya erken teslim alabilirsiniz.
          Kesin süre ve koşullar rezervasyon onayında belirtilecektir.
        </p>
      </div>
    </div>
  );
};

const SummaryStep: React.FC<{
  formData: ReservationData;
}> = ({ formData }) => {
  const estimate = estimatePalletCost(formData.palletCount, formData.plannedDuration);

  return (
  <div className="space-y-6">
    <h3 className="text-2xl font-semibold mb-6">Rezervasyon Özeti</h3>
    
    <div className="grid md:grid-cols-2 gap-8">
      {/* Müşteri Bilgileri */}
      <div className="bg-hero-background rounded-lg p-6">
        <h4 className="text-lg font-semibold mb-4">Müşteri Bilgileri</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="font-medium">Ad Soyad:</span>
            <span>{formData.firstName} {formData.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Şirket:</span>
            <span>{formData.company}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">E-posta:</span>
            <span>{formData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Telefon:</span>
            <span>{formData.phone}</span>
          </div>
        </div>
      </div>

      {/* Rezervasyon Detayları */}
      <div className="bg-hero-background rounded-lg p-6">
        <h4 className="text-lg font-semibold mb-4">Rezervasyon Detayları</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="font-medium">Palet Sayısı:</span>
            <span>{formData.palletCount} adet</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Başlangıç Tarihi:</span>
            <span>{new Date(formData.plannedDate).toLocaleDateString('tr-TR')}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Planlanan Süre:</span>
            <span>{formData.plannedDuration} gün</span>
          </div>
        </div>
      </div>
    </div>

    {/* Tahmini tutar */}
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
      <h4 className="text-lg font-semibold mb-4">Tahmini Tutar (KDV hariç)</h4>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <span>
            Depolama: {estimate.pallets} palet × {estimate.days} gün × {formatTL(palletPrices.storagePerPalletDay)}
          </span>
          <span className="whitespace-nowrap font-medium">{formatTL(estimate.storage)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span>
            İndir-bindir (giriş ve çıkış): {estimate.pallets} palet × {formatTL(palletPrices.handlingPerPallet)}
          </span>
          <span className="whitespace-nowrap font-medium">{formatTL(estimate.handling)}</span>
        </div>
        <hr className="my-3" />
        <div className="flex justify-between gap-4 text-lg font-bold">
          <span>Tahmini Toplam:</span>
          <span className="whitespace-nowrap">{formatTL(estimate.total)} + KDV</span>
        </div>
      </div>
      <p className="text-xs text-gray-600 mt-3">
        * KDV hariç tahmindir; standart palet (80 × 120 cm, en fazla 170 cm) içindir. Kesin kapsam ve fiyat,
        ürününüz ve palet ölçüleriniz görüldükten sonra teyit edilir.
      </p>
      <p className="text-xs text-gray-600 mt-2">
        Depolama bedeli, her gün depoda fiilen bulunan palet sayısı üzerinden hesaplanır. Asgari aylık tutar ve
        palet taahhüdü yoktur.
      </p>
      {estimate.pallets > palletPrices.quoteAbovePallets && (
        <p className="text-xs text-gray-600 mt-2">
          {palletPrices.quoteAbovePallets} paletin üzerindeki talepler için kesin fiyat teklifle bildirilir.
        </p>
      )}
    </div>

    {/* Notlar */}
    {formData.note && (
      <div className="bg-hero-background rounded-lg p-4">
        <h4 className="font-semibold mb-2">Ek Notlarınız</h4>
        <p className="text-sm text-foreground-accent">{formData.note}</p>
      </div>
    )}

    <p className="text-sm text-foreground-accent">
      <strong className="text-foreground">Son adım:</strong> Rezervasyonunuzu oluşturmak için &quot;Rezervasyonu Oluştur&quot; butonuna tıklayın.
      Talebiniz bize ulaşınca sizi arar, giriş gününü ve saatini birlikte planlarız.
    </p>
  </div>
  );
};

export default ReservationForm;