/**
 * Bab 2 — Empat macam norma dan aktivitas Detektif Pelanggaran Norma.
 *
 * CATATAN UNTUK GURU/DEVELOPER:
 * - Contoh pelanggaran (`example`, teks kasus) berasal dari bahan sumber.
 * - `description`, `source`, `consequenceOrSanction`, `explanation`, serta alasan/dampak/petunjuk
 *   pada kasus detektif adalah DRAF penjelas umum (CLAUDE.md §2.2), bukan kutipan bahan sumber.
 *   Semua ditandai `reviewRequired: true` dan wajib ditinjau guru. Label ini tidak ditampilkan ke siswa.
 * - Jangan menambahkan rincian denda, ancaman pidana, dalil agama, atau hukuman tertentu.
 */
import type { DetectiveCase, NormId, NormType } from "../types";

export const norms: NormType[] = [
  {
    id: "agama",
    number: 1,
    title: "Norma Agama",
    shortTitle: "Agama",
    description: "Aturan hidup yang berasal dari ajaran Tuhan dan ajaran agama yang dianut.",
    source: "Ajaran Tuhan dan ajaran agama yang dianut.",
    example: "Contoh pelanggaran: tidak melaksanakan kewajiban beribadah.",
    consequenceOrSanction:
      "Konsekuensi moral dan keagamaan menurut ajaran agama masing-masing.",
    explanation:
      "Setiap agama mengajarkan kebaikan dan kewajiban kepada pemeluknya. Menaati norma agama berarti menjalankan ajaran agama yang kita anut dan menghormati teman yang beragama lain.",
    art: "norm-agama",
    reviewRequired: true,
    reviewNote: "Sumber & konsekuensi adalah draf umum; jangan menyamaratakan antaragama.",
  },
  {
    id: "kesusilaan",
    number: 2,
    title: "Norma Kesusilaan",
    shortTitle: "Kesusilaan",
    description: "Aturan hidup yang berasal dari hati nurani tentang baik dan buruk.",
    source: "Hati nurani dan nilai moral.",
    example: "Contoh pelanggaran: berkata tidak jujur.",
    consequenceOrSanction: "Rasa bersalah, penyesalan, atau penilaian moral dari diri sendiri dan orang lain.",
    explanation:
      "Hati nurani membantu kita membedakan perbuatan baik dan buruk. Jujur membuat orang lain percaya kepada kita.",
    art: "norm-kesusilaan",
    reviewRequired: true,
  },
  {
    id: "kesopanan",
    number: 3,
    title: "Norma Kesopanan",
    shortTitle: "Kesopanan",
    description: "Aturan hidup tentang sikap dan tata krama dalam pergaulan sehari-hari.",
    source: "Kebiasaan, tata krama, dan nilai kesopanan dalam masyarakat.",
    example: "Contoh pelanggaran: berbicara kasar kepada orang tua.",
    consequenceOrSanction: "Teguran atau berkurangnya penghargaan dari orang lain.",
    explanation:
      "Tata krama membuat kita saling menghargai. Berbicara dengan sopan kepada orang tua, guru, dan teman menunjukkan sikap hormat.",
    art: "norm-kesopanan",
    reviewRequired: true,
  },
  {
    id: "hukum",
    number: 4,
    title: "Norma Hukum",
    shortTitle: "Hukum",
    description: "Aturan tertulis yang dibuat dan ditetapkan oleh lembaga yang berwenang.",
    source: "Peraturan resmi yang berlaku dan ditetapkan oleh lembaga berwenang.",
    example: "Contoh pelanggaran: melanggar peraturan lalu lintas.",
    consequenceOrSanction: "Sanksi resmi sesuai aturan dan jenis pelanggaran yang berlaku.",
    explanation:
      "Norma hukum bersifat tertulis dan berlaku untuk semua warga. Menaatinya membuat kehidupan bersama tertib dan aman, misalnya di jalan raya.",
    art: "norm-hukum",
    reviewRequired: true,
  },
];

export const normById = (id: NormId): NormType => {
  const found = norms.find((norm) => norm.id === id);
  if (!found) throw new Error(`Unknown norm id: ${id}`);
  return found;
};

/** Narasi yang dibacakan oleh tombol "Dengarkan". Semua isinya juga tampil sebagai teks. */
export const normNarration = (norm: NormType): string =>
  [
    norm.title + ".",
    norm.description,
    "Sumber aturan: " + norm.source,
    norm.example,
    "Konsekuensi atau sanksi: " + norm.consequenceOrSanction,
    norm.explanation,
  ].join(" ");

export const detectiveCases: DetectiveCase[] = [
  {
    id: "ibadah",
    number: 1,
    text: "Tidak melaksanakan kewajiban beribadah",
    art: "case-ibadah",
    correctNormId: "agama",
    reason: "Kewajiban beribadah bersumber dari ajaran Tuhan dan agama yang dianut.",
    impact:
      "Seseorang lalai terhadap ajaran agamanya. Konsekuensinya dipahami menurut ajaran agama masing-masing.",
    hint: "Perhatikan kata “beribadah”. Aturan tentang ibadah berasal dari mana, ya?",
    reviewRequired: true,
  },
  {
    id: "jujur",
    number: 2,
    text: "Berkata tidak jujur",
    art: "case-jujur",
    correctNormId: "kesusilaan",
    reason: "Kejujuran berkaitan dengan hati nurani tentang baik dan buruk.",
    impact: "Orang lain menjadi sulit percaya, dan kita bisa merasa bersalah atau menyesal.",
    hint: "Saat berbohong, bagian diri kita yang merasa tidak tenang adalah hati nurani. Norma apa yang bersumber dari hati nurani?",
    reviewRequired: true,
  },
  {
    id: "kasar",
    number: 3,
    text: "Berbicara kasar kepada orang tua",
    art: "case-kasar",
    correctNormId: "kesopanan",
    reason: "Cara berbicara kepada orang tua diatur oleh tata krama dan kebiasaan baik di masyarakat.",
    impact: "Orang tua merasa tidak dihargai, dan kita bisa mendapat teguran.",
    hint: "Kasus ini tentang cara bersikap dan bertutur kata. Norma mana yang mengatur tata krama?",
    reviewRequired: true,
  },
  {
    id: "lalu-lintas",
    number: 4,
    text: "Melanggar peraturan lalu lintas",
    art: "case-lalulintas",
    correctNormId: "hukum",
    reason: "Peraturan lalu lintas adalah aturan resmi yang ditetapkan oleh lembaga berwenang.",
    impact:
      "Membahayakan diri sendiri dan pengguna jalan lain, serta dapat dikenai sanksi resmi sesuai aturan yang berlaku.",
    hint: "Peraturan lalu lintas ditulis dan ditetapkan secara resmi. Norma mana yang tertulis dan resmi?",
    reviewRequired: true,
  },
];
