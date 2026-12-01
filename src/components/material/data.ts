import {
  EyeIcon,
  HandIcon,
  HeadphonesIcon,
  LightbulbIcon,
} from "@phosphor-icons/react";
import type { Icon } from "@phosphor-icons/react";

export const IMAGES: Record<string, { ai: string; real: string }> = {
  tangan: {
    ai: "/material/tangan-ai.png",
    real: "/material/tangan-real.png",
  },
  audio: {
    ai: "/material/audio-ai.png",
    real: "/material/audio-real.png",
  },
  detail: {
    ai: "/material/detail-ai.png",
    real: "/material/detail-real.png",
  },
  cahaya: {
    ai: "/material/cahaya-ai.png",
    real: "/material/cahaya-real.png",
  },
};

export type Topic = {
  id: string;
  label: string;
  title: string;
  body: string;
  example: string;
  tip: string;
  icon: Icon;
  color: string;
  text: string;
};

export const TOPICS: Topic[] = [
  {
    id: "tangan",
    label: "Gerakan Tangan",
    title: "Artefak tangan & jari",
    body:
      "Jari yang bergabung, terlalu banyak atau kurang buku jari, hingga gerakan tangan yang menembus benda merupakan beberapa kejanggalan yang bisa muncul pada video AI.",
    example:
      "Perhatikan ketika seseorang melambaikan tangan, memegang benda, atau melakukan gerakan cepat. Bentuk jari bisa berubah atau terlihat tidak wajar.",
    tip:
      "Fokuskan perhatian pada bentuk jari dan interaksi tangan dengan benda di sekitarnya.",
    icon: HandIcon,
    color: "bg-[#fca5a5]",
    text: "text-slate-900",
  },
  {
    id: "audio",
    label: "Audio",
    title: "Audio mulus, gerak aneh",
    body:
      "Suara pada video AI terkadang terdengar natural, tetapi tidak selalu sesuai dengan gerakan orang yang terlihat di dalam video.",
    example:
      "Suara tetap terdengar lancar ketika gerakan bibir tidak sesuai, ekspresi berubah terlalu cepat, atau gerakan terlihat terlalu halus.",
    tip:
      "Perhatikan kesesuaian antara suara, gerakan bibir, ekspresi wajah, dan situasi dalam video.",
    icon: HeadphonesIcon,
    color: "bg-[#8ed4fa]",
    text: "text-slate-900",
  },
  {
    id: "detail",
    label: "Detail",
    title: "Latar & detail berubah",
    body:
      "Video AI terkadang kesulitan mempertahankan detail objek secara konsisten dari satu frame ke frame berikutnya.",
    example:
      "Tulisan di latar belakang berubah bentuk, pola lantai terlihat berbeda, atau objek kecil tiba-tiba menghilang dan muncul kembali.",
    tip:
      "Jangan hanya melihat objek utama. Perhatikan juga tulisan, benda di belakang, dan detail lingkungan.",
    icon: EyeIcon,
    color: "bg-[#c6e84a]",
    text: "text-slate-900",
  },
  {
    id: "cahaya",
    label: "Pencahayaan",
    title: "Cahaya & bayangan aneh",
    body:
      "Pencahayaan pada video AI terkadang berubah secara tidak wajar. Arah cahaya, intensitas, dan bayangan bisa terlihat tidak sesuai dengan kondisi lingkungan.",
    example:
      "Bayangan mengarah ke arah berbeda dari sumber cahaya, pantulan pada benda tidak sesuai, atau pencahayaan berubah tiba-tiba.",
    tip:
      "Perhatikan arah bayangan, pantulan pada permukaan benda, dan konsistensi cahaya sepanjang video.",
    icon: LightbulbIcon,
    color: "bg-[#6c5cff]",
    text: "text-white",
  },
];
