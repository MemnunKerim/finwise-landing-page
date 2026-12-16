import {
  BsClipboardCheck,
  BsTruck,
  BsGraphUpArrow,
  BsBoxArrowDown
} from "react-icons/bs";
import { IProcessStep } from "@/types";

export const processSteps: IProcessStep[] = [
  {
    id: 1,
    title: "Depo Talebi Oluşturun",
    desc: "Rezervasyon formuna palet sayısını, başlangıç tarihini ve tahmini süreyi yazın.",
    icon: BsClipboardCheck,
  },
  {
    id: 2,
    title: "Onay ve Gönderim",
    desc: "Sizi arar, giriş gününü birlikte planlarız. Paletlerinizi getirirsiniz; indirip sisteme kaydederiz.",
    icon: BsTruck,
  },
  {
    id: 3,
    title: "Depolama ve Yönetim",
    desc: "Paletlerinizi, hareketleri ve faturalarınızı müşteri panelinden izleyin.",
    icon: BsGraphUpArrow,
  },
  {
    id: 4,
    title: "Teslim Alma",
    desc: "Haber verin; çalışma saatlerinde paletleriniz aynı gün aracınıza yüklenir.",
    icon: BsBoxArrowDown,
  },
];
