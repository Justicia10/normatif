/**
 * Bab 4 — Bank soal Kuis Evaluasi Berpikir Kritis.
 *
 * Soal, pilihan, dan kunci berasal dari Bahan Ajar Digital NORMATIF.pdf (Kartu Pertanyaan 1–5).
 * `explanation` adalah DRAF pembahasan (reviewRequired) untuk ditinjau guru.
 * `indicatorTags` sengaja dikosongkan: pemetaan ke enam indikator berpikir kritis belum divalidasi,
 * sehingga skor per indikator TIDAK ditampilkan. Bank soal dapat diperluas menjadi 5–10 soal atau lebih
 * cukup dengan menambah objek baru ke array di bawah.
 */
import type { QuizQuestion } from "../types";

export const PASSING_SCORE = 75;

export const quizIntro = {
  title: "Uji Tantangan Duta Norma",
  headline: "Siap Menjadi Duta Norma?",
  instruction:
    "Bacalah soal, analisis kasus, pilih jawaban paling tepat, dan periksa kembali sebelum mengirimkan.",
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    prompt:
      "Di sekolah, beberapa temanmu membuang sampah sembarangan karena merasa tidak ada guru yang melihat. Sikapmu yang paling sesuai dengan norma dan nilai Pancasila adalah ...",
    options: [
      { id: "A", text: "Ikut membuang sampah karena tidak ada yang melarang." },
      { id: "B", text: "Menegur dengan sopan dan mengajak untuk membuang sampah pada tempatnya." },
      { id: "C", text: "Diam saja agar tidak dianggap sok benar." },
      { id: "D", text: "Memfoto dan mengirimkannya ke teman lain." },
    ],
    correctOptionId: "B",
    explanation:
      "Menaati aturan tidak bergantung pada ada atau tidaknya guru. Menegur dengan sopan dan mengajak teman menjaga kebersihan adalah sikap peduli dan bertanggung jawab.",
    art: "q1",
    indicatorTags: [],
    reviewRequired: true,
  },
  {
    id: "q2",
    prompt: "Apa yang dimaksud dengan norma dalam kehidupan sehari-hari?",
    options: [
      { id: "A", text: "Kebiasaan bermain bersama teman." },
      { id: "B", text: "Aturan atau pedoman dalam bertingkah laku." },
      { id: "C", text: "Keinginan untuk melakukan sesuatu." },
      { id: "D", text: "Kegiatan yang dilakukan setiap hari." },
    ],
    correctOptionId: "B",
    explanation:
      "Norma adalah aturan atau kaidah yang menjadi pedoman perilaku manusia dalam kehidupan bermasyarakat.",
    art: "q2",
    indicatorTags: [],
    reviewRequired: true,
  },
  {
    id: "q3",
    prompt: "Mengapa kita harus menaati norma dalam kehidupan?",
    options: [
      { id: "A", text: "Agar mendapatkan hadiah dari orang lain." },
      { id: "B", text: "Agar dapat melakukan segala sesuatu sesuka hati." },
      { id: "C", text: "Agar kehidupan menjadi tertib, aman, dan harmonis." },
      { id: "D", text: "Agar orang lain selalu mengikuti keinginan kita." },
    ],
    correctOptionId: "C",
    explanation:
      "Norma menjadi pedoman agar kehidupan berjalan tertib, aman, nyaman, dan harmonis, bukan untuk mendapat hadiah atau memaksakan keinginan.",
    art: "q3",
    indicatorTags: [],
    reviewRequired: true,
  },
  {
    id: "q4",
    prompt: "Berikut ini yang merupakan contoh penerapan norma kesopanan di sekolah adalah ...",
    options: [
      { id: "A", text: "Berbicara dengan sopan kepada guru." },
      { id: "B", text: "Membuang sampah di halaman sekolah." },
      { id: "C", text: "Datang terlambat ke sekolah." },
      { id: "D", text: "Mengganggu teman saat belajar." },
    ],
    correctOptionId: "A",
    explanation:
      "Norma kesopanan mengatur tata krama. Berbicara dengan sopan kepada guru menunjukkan sikap hormat.",
    art: "q4",
    indicatorTags: [],
    reviewRequired: true,
  },
  {
    id: "q5",
    prompt: "Apa akibat yang dapat terjadi apabila seseorang tidak mematuhi aturan?",
    options: [
      { id: "A", text: "Kehidupan menjadi semakin teratur." },
      { id: "B", text: "Lingkungan menjadi lebih nyaman." },
      { id: "C", text: "Hubungan antarmanusia semakin harmonis." },
      { id: "D", text: "Terjadi ketidaktertiban dan perselisihan." },
    ],
    correctOptionId: "D",
    explanation:
      "Jika aturan tidak dipatuhi, setiap orang bertindak sesuka hati sehingga muncul ketidaktertiban dan perselisihan.",
    art: "q5",
    indicatorTags: [],
    reviewRequired: true,
  },
];
