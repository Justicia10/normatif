/**
 * Bab 1 — video pemantik animasi (storyboard).
 *
 * Bahan sumber meminta video pemantik 1–2 menit tentang fenomena aturan sehari-hari,
 * tetapi tidak menyertakan video. Video ini adalah ANIMASI ILUSTRASI buatan sendiri,
 * disusun dari adegan Bab 1 dan contoh pelanggaran yang ada di bahan sumber.
 * Naskah narasi di bawah adalah DRAF yang perlu ditinjau guru (reviewRequired).
 * Pertanyaan pada adegan terakhir diambil dari pertanyaan pemantik bahan sumber.
 *
 * Narasi sengaja tidak memberi label "tertib/tidak tertib", supaya siswa
 * sendiri yang menilai adegan di bawah video.
 *
 * Membuat ulang video: lihat scripts/make_film.py.
 */
import type { ArtId } from "../art/scenes";
import { pemantikQuestions } from "./chapterOne";

export type FilmScene = {
  id: string;
  art: ArtId;
  /** Large heading on the scene (title and closing cards only). */
  heading?: string;
  narration: string;
};

export const pemantikFilm = {
  title: "Mengapa Hidup Membutuhkan Aturan?",
  reviewRequired: true,
  scenes: [
    {
      id: "pembuka",
      art: "cover",
      heading: "Mengapa Hidup Membutuhkan Aturan?",
      narration: "Halo, teman-teman! Ayo kita amati kejadian di sekitar kita. Perhatikan baik-baik, ya.",
    },
    {
      id: "kantin",
      art: "b1-orderly",
      narration: "Di kantin sekolah, teman-teman berbaris dan menunggu giliran membeli makanan.",
    },
    {
      id: "sampah",
      art: "b1-trash",
      narration: "Seorang siswi membuang bungkus jajan ke tempat sampah.",
    },
    {
      id: "dorong",
      art: "b1-chaos",
      narration: "Di antrean yang lain, beberapa siswa saling dorong dan berteriak.",
    },
    {
      id: "lorong",
      art: "b1-rules",
      narration: "Ada juga siswa yang berlari kencang di lorong sekolah.",
    },
    {
      id: "jalan",
      art: "case-lalulintas",
      narration: "Di jalan raya, seorang pengendara motor tetap melaju walaupun lampu menyala merah.",
    },
    {
      id: "penutup",
      art: "guide",
      heading: "Ayo Berpikir!",
      narration: `Sekarang, coba pikirkan. ${pemantikQuestions.join(" ")} Nilailah gambar-gambar di bawah video ini, lalu tuliskan pendapatmu.`,
    },
  ] satisfies FilmScene[],
};
