/**
 * Identitas produk, CP, TP, ITP, dan prinsip Pembelajaran Mendalam.
 * Sumber: PENGEMBANGAN BAHAN AJAR NORMATIF.docx (Langkah 1) dan CLAUDE.md §1, §3.
 */

export const product = {
  name: "NORMATIF",
  longName: "Norma Interaktif dan Edukatif",
  tagline: "Belajar Norma, Membangun Karakter, Menjadi Warga Cilik yang Kritis!",
  subject: "Pendidikan Pancasila",
  grade: "Kelas V SD",
  phase: "Fase C",
} as const;

export const capaianPembelajaran =
  "Mengimplementasikan bentuk-bentuk norma, hak, dan kewajiban dalam kedudukannya sebagai warga negara; mengenal Pembukaan Undang-Undang Dasar Negara Republik Indonesia tahun 1945; mempraktikkan musyawarah untuk membuat kesepakatan dan aturan bersama, serta menerapkannya dalam lingkungan keluarga dan sekolah.";

export const tujuanPembelajaran =
  "Melalui bahan ajar digital NORMATIF dengan kegiatan bermain peran (Role Playing), peserta didik mampu menginterpretasi, menganalisis, mengevaluasi, menyimpulkan, menjelaskan alasan logis, serta merefleksikan penerapan bentuk-bentuk norma (agama, kesusilaan, kesopanan, dan hukum) dalam kehidupan sehari-hari secara kritis.";

export type Indikator = {
  number: number;
  label: string;
  stage: "Memahami" | "Mengaplikasi" | "Merefleksi";
  text: string;
  chapter: string;
};

export const indikatorTujuan: Indikator[] = [
  {
    number: 1,
    label: "Interpretasi",
    stage: "Memahami",
    text: "Menginterpretasi pengertian norma serta mengidentifikasi empat macam norma (agama, kesusilaan, kesopanan, hukum) beserta sumber dan sanksinya dari fenomena kehidupan sehari-hari.",
    chapter: "Bab 1 & Bab 2",
  },
  {
    number: 2,
    label: "Analisis",
    stage: "Mengaplikasi",
    text: "Menganalisis keterkaitan antara kasus pelanggaran norma dengan jenis norma yang dilanggar serta dampak yang ditimbulkannya di lingkungan rumah, sekolah, dan masyarakat.",
    chapter: "Bab 2",
  },
  {
    number: 3,
    label: "Evaluasi dan Inferensi",
    stage: "Mengaplikasi",
    text: "Mengevaluasi tindakan tokoh dan menyimpulkan solusi penyelesaian masalah melalui simulasi digital serta praktik bermain peran berdasarkan dilema norma.",
    chapter: "Bab 3",
  },
  {
    number: 4,
    label: "Eksplanasi dan Refleksi Diri",
    stage: "Merefleksi",
    text: "Memberikan argumentasi logis atas keputusan yang diambil dan merefleksikan perilaku ketaatan terhadap norma dalam kehidupan sehari-hari.",
    chapter: "Bab 4 & Refleksi",
  },
];

export const criticalThinkingIndicators = [
  { id: "interpretasi", label: "Interpretasi" },
  { id: "analisis", label: "Analisis" },
  { id: "evaluasi", label: "Evaluasi" },
  { id: "inferensi", label: "Inferensi" },
  { id: "eksplanasi", label: "Eksplanasi" },
  { id: "refleksi-diri", label: "Refleksi Diri" },
] as const;

export const learningStages = [
  {
    title: "Memahami",
    principle: "Mindful & Meaningful",
    text: "Mengamati fenomena di sekitar, lalu memahami pengertian norma dan empat macam norma.",
    chapters: "Bab 1 · Bab 2",
  },
  {
    title: "Mengaplikasi",
    principle: "Meaningful & Joyful",
    text: "Menganalisis kasus pelanggaran norma dan bermain peran untuk mencari solusi.",
    chapters: "Bab 2 · Bab 3",
  },
  {
    title: "Merefleksi",
    principle: "Mindful & Joyful",
    text: "Mengerjakan kuis berpikir kritis, lalu menulis refleksi dan janji aksi nyata.",
    chapters: "Bab 4 · Refleksi",
  },
] as const;

export const deepLearningPrinciples = [
  {
    title: "Mindful",
    subtitle: "Berkesadaran",
    text: "Memperhatikan fenomena di sekitar, menyadari perilaku sendiri, dan berpikir sebelum bertindak.",
  },
  {
    title: "Meaningful",
    subtitle: "Bermakna",
    text: "Menghubungkan norma dengan pengalaman nyata di rumah, sekolah, dan masyarakat.",
  },
  {
    title: "Joyful",
    subtitle: "Menggembirakan",
    text: "Belajar aktif lewat ilustrasi, kartu interaktif, analisis kasus, bermain peran, dan kuis.",
  },
] as const;

/** Alur langkah belajar (halaman Orientasi pada bahan sumber, "Daftar Isi"). */
export const learningSteps = [
  "Mulai belajar",
  "Isi identitas",
  "Pilih menu",
  "Pelajari materi",
  "Ikuti aktivitas",
  "Role Playing",
  "Kerjakan evaluasi",
  "Refleksi",
] as const;

/** Fungsi tombol (halaman Petunjuk Penggunaan pada bahan sumber). */
export const buttonGuide = [
  { label: "Mulai Belajar", text: "Digunakan untuk memulai kegiatan pembelajaran.", tone: "orange" },
  { label: "Kembali", text: "Digunakan untuk kembali ke halaman sebelumnya.", tone: "blue" },
  { label: "Lanjut", text: "Digunakan untuk berpindah ke halaman berikutnya.", tone: "orange" },
  { label: "Apa Itu Norma?", text: "Digunakan untuk membuka bagian pengenalan konsep norma.", tone: "blue" },
  { label: "Lihat Pembahasan", text: "Digunakan untuk melihat penjelasan atau pembahasan dari materi.", tone: "orange" },
  { label: "Simpan / Unduh Ringkasan", text: "Digunakan untuk menyimpan atau mengunduh ringkasan materi.", tone: "orange" },
  { label: "Selesai", text: "Digunakan untuk menandai bahwa kamu telah menyelesaikan kegiatan.", tone: "green" },
  { label: "Menu Utama", text: "Digunakan untuk kembali ke halaman utama yang menampilkan pilihan menu.", tone: "blue" },
] as const;
