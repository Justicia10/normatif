import type { ArtId } from "./scenes";
import type { SfxName } from "../audio/sfx";

/**
 * Description of every illustration. `caption` is the alt text and is also
 * what the "listen" button reads aloud. `sfx` is the short sound played when
 * a child taps the picture.
 */
export const artCatalog: Record<ArtId, { caption: string; sfx: SfxName }> = {
  cover: {
    caption: "Empat siswa SD berseragam merah putih melambai dengan gembira di depan sekolah yang rapi dan tertib.",
    sfx: "bell",
  },
  guide: { caption: "Seorang siswi menunjuk papan bertuliskan Ayo Belajar.", sfx: "chime" },
  "menu-guide": { caption: "Seorang siswa melambai di samping buku NORMATIF.", sfx: "chime" },
  detective: {
    caption: "Anak detektif bertopi memegang kaca pembesar, dikelilingi tanda tanya.",
    sfx: "sparkle",
  },
  "roleplay-kids": { caption: "Dua siswa bermain peran di atas panggung kelas.", sfx: "pop" },
  "quiz-kids": { caption: "Tiga siswa mengangkat tangan dan berpikir di depan papan kuis.", sfx: "pop" },
  celebrate: { caption: "Dua siswa bersorak gembira di samping medali Duta Norma.", sfx: "fanfare" },
  trophy: { caption: "Medali bintang Duta Norma Berpikir Kritis.", sfx: "fanfare" },

  "b1-orderly": { caption: "Siswa berbaris rapi menunggu giliran di kantin sekolah.", sfx: "chime" },
  "b1-trash": { caption: "Seorang siswi membuang sampah ke tempat sampah. Lingkungan menjadi bersih.", sfx: "drop" },
  "b1-chaos": { caption: "Beberapa siswa saling dorong dan berteriak di antrean kantin.", sfx: "clatter" },
  "b1-rules": {
    caption: "Seorang siswa berlari di lorong sekolah di dekat tulisan Patuhi Aturan. Teman-temannya terkejut.",
    sfx: "whoosh",
  },

  "norm-agama": { caption: "Seorang anak menangkupkan tangan dengan tenang dan khusyuk.", sfx: "chime" },
  "norm-kesusilaan": { caption: "Seorang anak tersenyum dengan hati yang bersinar, tanda hati nurani yang baik.", sfx: "heart" },
  "norm-kesopanan": { caption: "Seorang anak menyapa ibunya dengan sopan dan ramah di rumah.", sfx: "chime" },
  "norm-hukum": { caption: "Timbangan keadilan, buku undang-undang, dan lampu lalu lintas.", sfx: "bell" },

  "case-ibadah": {
    caption: "Jam sudah berbunyi, tetapi seorang anak tetap asyik bermain gim di sofa.",
    sfx: "bell",
  },
  "case-jujur": {
    caption: "Vas pecah di lantai. Seorang anak menyembunyikan tangan di belakang punggung saat ibunya bertanya.",
    sfx: "clatter",
  },
  "case-kasar": { caption: "Seorang anak berbicara kasar dengan suara keras kepada ibunya yang sedih.", sfx: "grumble" },
  "case-lalulintas": {
    caption: "Pengendara motor melaju saat lampu lalu lintas menyala merah.",
    sfx: "horn",
  },

  "comic-1": { caption: "Seorang siswa tiba-tiba masuk ke depan antrean kantin.", sfx: "whoosh" },
  "comic-2": { caption: "Siswi yang sedang mengantre mengangkat tangan dan mengingatkan temannya.", sfx: "pop" },
  "comic-3": { caption: "Seorang teman melihat kejadian sambil memegang dagu dan ragu-ragu.", sfx: "hmm" },
  "comic-4": { caption: "Ketua kelas berselempang datang menengahi, dan semua kembali tersenyum.", sfx: "chime" },

  "role-1": { caption: "Siswa yang menyerobot antrean, bersedekap dengan wajah yakin.", sfx: "whoosh" },
  "role-2": { caption: "Siswi yang sedang mengantre, mengangkat tangan untuk mengingatkan.", sfx: "pop" },
  "role-3": { caption: "Teman yang melihat kejadian, berpikir sambil memegang dagu.", sfx: "hmm" },
  "role-4": { caption: "Ketua kelas berselempang emas yang mengajak teman-teman rukun.", sfx: "chime" },

  q1: { caption: "Seorang siswi dengan ramah mengajak temannya membuang sampah pada tempatnya.", sfx: "drop" },
  q2: { caption: "Buku NORMA berisi daftar aturan untuk bertingkah laku.", sfx: "page" },
  q3: { caption: "Anak-anak bergandengan dengan gembira di lingkungan yang rukun.", sfx: "chime" },
  q4: { caption: "Seorang siswi berbicara dengan sopan kepada gurunya.", sfx: "chime" },
  q5: { caption: "Dua anak bertengkar dengan wajah marah.", sfx: "grumble" },
};
