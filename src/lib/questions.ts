import { SecurityCameraIcon } from "@phosphor-icons/react";
import type { Answer } from "./types";

type Difficulty = "mudah" | "sedang" | "sulit" | "sangat-sulit" | "ekstrem";

type Candidate = {
  src: string;
  answer: Answer;
  hint: string;
};

export type Question = Candidate & {
  id: string;
  difficulty: Difficulty;
};

export const DIFFICULTY_ORDER: readonly Difficulty[] = [
  "mudah",
  "sedang",
  "sulit",
  "sangat-sulit",
  "ekstrem",
] as const;

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  mudah: "Mudah",
  sedang: "Sedang",
  sulit: "Sulit",
  "sangat-sulit": "Sangat Sulit",
  ekstrem: "Ekstrem",
};

/** Tahap buka video dalam persentase durasi total (20% → 60% → 100%). */
export const UNLOCK_STEPS = [0.2, 0.6, 1.0] as const;

/**
 * Pool kandidat video per difficulty.
 * ATURAN: tiap pool wajib punya minimal 1 video AI dan 1 video manusia.
 */
export const pools: Record<Difficulty, readonly Candidate[]> = {
  mudah: [
    { src: "/ai-video/ai-1.mp4", answer: "ai", hint: "Perhatikan gerakan pemain, interaksi dengan bola, serta bentuk jaring gawang yang terlihat kurang konsisten." },
    { src: "/human-video/human-1.mp4", answer: "human", hint: "Pantulan lampu, gerakan wiper, serta kondisi lalu lintas yang berubah secara alami di tengah hujan." },
  ],
  sedang: [
    { src: "/ai-video/ai-2.mp4", answer: "ai", hint: "Ekspresi wajah dan gerakan interaksi kedua orang terlihat cukup natural, tetapi detail visual pergerakan kecil, serta suara percakapan patut diperhatikan." },
    { src: "/human-video/human-2.mp4", answer: "human", hint: "Interaksi spontan para koki, pergerakan tangan saat memasak, serta perubahan bentuk makanan yang konsisten." },
  ],
  sulit: [
    { src: "/ai-video/ai-3.mp4", answer: "ai", hint: "Perubahan bentuk asap terlihat cukup meyakinkan, tetapi perhatikan karakter suara yang terdengar kurang natural dibandingkan situasi yang ditampilkan." },
    { src: "/human-video/human-3.mp4", answer: "human", hint: "Aktivitas para pedagang, interaksi antarorang, serta gerakan kamera yang mengikuti situasi secara spontan." },
  ],
  "sangat-sulit": [
    { src: "/ai-video/ai-4.mp4", answer: "ai", hint: "Pantulan cahaya di jalan dan pergerakan kendaraan terlihat cukup realistis, tetapi konsistensi detail objek patut diamati." },
    { src: "/human-video/human-4.mp4", answer: "human", hint: "Aktivitas panen yang dilakukan secara bersamaan, gerakan tubuh pekerja, serta interaksi mereka dengan peralatan dan lingkungan." },
  ],
  ekstrem: [
    { src: "/ai-video/ai-5.mp4", answer: "ai", hint: "Suara terdengar cukup natural, tetapi perhatikan detail wajah, rambut, serta bentuk dan pergerakan tubuh yang terkadang terlihat kurang konsisten." },
    { src: "/human-video/human-5.mp4", answer: "human", hint: "Perhatikan ekspresi spontan, pergerakan orang di latar belakang, serta interaksi antarindividu yang berlangsung secara dinamis." },
  ],
};

/** Ambil 1 sesi berisi 5 soal: tiap difficulty diambil 1 kandidat acak. */
export function pickRandomSession( onSecondCycle: boolean ): Question[] {
  
  const firstCycle: Question[] = [];
  const secondCycle: Question[] = [];


  for (const difficulty of DIFFICULTY_ORDER) {
    const candidates = pools[difficulty];
    const pickIndex = Math.floor(Math.random() * candidates.length)
    const pick = candidates[pickIndex];
    const secondPick = candidates[(pickIndex + 1) % 2];
    // console.log(`${pick.src}: ${pickIndex}, ${secondPick.src}: ${(pickIndex + 1) % 2}`)
    firstCycle.push({
      id: `${difficulty}-${pick.src}`,
      difficulty,
      ...pick,
    })
    secondCycle.push({
      id: `${difficulty}-${secondPick.src}`,
      difficulty,
      ...secondPick,
    }) 
  }
  if(onSecondCycle) return secondCycle
  else return firstCycle;
}
