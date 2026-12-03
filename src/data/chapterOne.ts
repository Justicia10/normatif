/**
 * Bab 1 — Mengapa Hidup Membutuhkan Aturan?
 * Materi inti, pertanyaan pemantik, dan pembahasan diambil dari
 * Bahan Ajar Digital NORMATIF.pdf (halaman Bab 1, "Apa itu norma?", dan pembahasan pemantik).
 */
import type { ArtId } from "../art/scenes";
import type { SceneJudgement } from "../types";

export const chapterOne = {
  title: "Mengapa Hidup Membutuhkan Aturan?",
  menuTitle: "Fenomena dan Konsep Dasar Norma",
  /**
   * Video pemantik: bahan sumber tidak menyertakan video, jadi ini adalah animasi ilustrasi
   * buatan sendiri dari adegan Bab 1 (naskah: src/data/pemantikFilm.ts, draf untuk ditinjau guru).
   * Dibuat ulang dengan scripts/make_film.py. Ganti path ini bila guru memiliki video sendiri;
   * isi undefined untuk kembali ke ilustrasi saja.
   */
  videoSrc: "video/pemantik.mp4" as string | undefined,
  videoCaptionsSrc: "video/pemantik.vtt" as string | undefined,
  videoPosterSrc: "video/pemantik-poster.jpg" as string | undefined,
};

export type PhenomenonScene = {
  id: string;
  art: ArtId;
  caption: string;
  answer: SceneJudgement;
  feedback: string;
};

/**
 * Adegan ilustrasi pemantik. Ilustrasi kartun dibuat ulang mengikuti adegan Bab 1 pada bahan sumber.
 * Keterangan adegan adalah deskripsi gambar (perlu ditinjau guru).
 */
export const phenomenonScenes: PhenomenonScene[] = [
  {
    id: "antre-kantin",
    art: "b1-orderly",
    caption: "Siswa mengantre dengan rapi di kantin.",
    answer: "tertib",
    feedback: "Semua menunggu giliran, jadi suasana aman dan tidak ada yang dirugikan.",
  },
  {
    id: "buang-sampah",
    art: "b1-trash",
    caption: "Seorang siswa membuang sampah ke tempatnya.",
    answer: "tertib",
    feedback: "Lingkungan tetap bersih sehingga semua orang merasa nyaman.",
  },
  {
    id: "serobot",
    art: "b1-chaos",
    caption: "Beberapa siswa saling dorong di antrean.",
    answer: "tidak-tertib",
    feedback: "Saling dorong membuat antrean kacau, bisa membuat orang terluka atau berselisih.",
  },
  {
    id: "berlari",
    art: "b1-rules",
    caption: "Seorang siswa berlari di lorong, padahal ada tulisan “Patuhi Aturan Sekolah”.",
    answer: "tidak-tertib",
    feedback: "Berlari di lorong dapat menabrak teman. Aturan dibuat agar semua tetap aman.",
  },
];

export const pemantikQuestions = [
  "Apa yang terjadi apabila semua orang tidak mematuhi aturan?",
  "Mengapa kita membutuhkan aturan dalam kehidupan?",
  "Apa akibatnya jika seseorang melanggar aturan?",
];

/** Pembahasan pertanyaan pemantik (halaman 16 bahan sumber). */
export const pemantikDiscussion = [
  "Kehidupan akan menjadi tidak tertib, tidak aman, dan sering terjadi perselisihan karena setiap orang bertindak sesuka hati tanpa memperhatikan hak dan kepentingan orang lain.",
  "Karena aturan menjadi pedoman dalam bertingkah laku agar kehidupan berjalan tertib, aman, nyaman, dan harmonis serta setiap orang dapat saling menghormati dan menghargai.",
  "Seseorang dapat merugikan diri sendiri maupun orang lain, mengganggu ketertiban, serta mendapatkan teguran atau sanksi sesuai dengan aturan yang berlaku.",
];

/** Halaman "Apa itu norma?" (halaman 15 bahan sumber). */
export const whatIsNorm = [
  "Norma adalah aturan atau ketentuan yang dibuat dan disepakati untuk mengatur perilaku manusia dalam kehidupan sehari-hari agar tercipta kehidupan yang tertib, aman, damai, dan harmonis.",
  "Norma membantu kita mengetahui perbuatan yang boleh dilakukan dan tidak boleh dilakukan ketika hidup bersama orang lain.",
];

export const normConcepts = [
  {
    id: "pengertian",
    title: "Pengertian Norma",
    text: "Aturan atau kaidah yang menjadi pedoman perilaku manusia dalam kehidupan bermasyarakat.",
    tone: "navy",
  },
  {
    id: "tujuan",
    title: "Tujuan Norma",
    text: "Mewujudkan ketertiban, keharmonisan, dan kebaikan bersama dalam kehidupan bermasyarakat.",
    tone: "orange",
  },
  {
    id: "manfaat",
    title: "Manfaat Norma",
    text: "Menciptakan keamanan, kenyamanan, menghargai hak orang lain, dan membangun karakter baik.",
    tone: "navy",
  },
  {
    id: "pentingnya",
    title: "Pentingnya Norma",
    text: "Menjaga ketertiban dan keadilan serta mencegah terjadinya konflik dalam masyarakat.",
    tone: "orange",
  },
] as const;

/** Infografis: norma → ketertiban → rasa aman/nyaman → kehidupan harmonis. */
export const normFlow = [
  { title: "Norma", text: "Pedoman berperilaku" },
  { title: "Ketertiban", text: "Semua tahu yang boleh dan tidak boleh" },
  { title: "Aman & Nyaman", text: "Hak setiap orang dihargai" },
  { title: "Hidup Harmonis", text: "Rukun dan saling menghormati" },
] as const;
