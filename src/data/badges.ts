import type { SectionId, SessionData } from "../types";

export type BadgeId = "bab-1" | "bab-2" | "bab-3" | "bab-4" | "refleksi";

export type Badge = {
  id: BadgeId;
  section: SectionId;
  name: string;
  /** Shown once earned: what the child did. */
  earnedText: string;
  /** Shown before: how to earn it, phrased as an invitation. */
  howTo: string;
  path: string;
  tone: "blue" | "orange" | "green" | "purple" | "pink";
};

/**
 * Personal milestone badges, one per chapter plus reflection.
 * They only mark the child's own progress: no points, no ranking, no comparison.
 * The Bab 4 badge is for finishing the quiz, whatever the score.
 */
export const badges: Badge[] = [
  {
    id: "bab-1",
    section: "bab-1",
    name: "Pengamat Cermat",
    earnedText: "Kamu mengamati kejadian di sekitar dan memikirkan pentingnya aturan.",
    howTo: "Nilai semua gambar dan buka pembahasan di Bab 1.",
    path: "/bab-1",
    tone: "blue",
  },
  {
    id: "bab-2",
    section: "bab-2",
    name: "Detektif Norma",
    earnedText: "Kamu mengenal empat macam norma dan memecahkan semua kasus.",
    howTo: "Buka keempat kartu norma dan selesaikan Detektif Pelanggaran Norma di Bab 2.",
    path: "/bab-2",
    tone: "green",
  },
  {
    id: "bab-3",
    section: "bab-3",
    name: "Warga Cilik Kritis",
    earnedText: "Kamu berlatih menyelesaikan dilema antrean lewat bermain peran.",
    howTo: "Ikuti cerita dilema dan kegiatan bermain peran di Bab 3.",
    path: "/bab-3",
    tone: "purple",
  },
  {
    id: "bab-4",
    section: "bab-4",
    name: "Pemberani Tantangan",
    earnedText: "Kamu berani menyelesaikan Uji Tantangan Duta Norma.",
    howTo: "Kerjakan dan kirim kuis di Bab 4.",
    path: "/bab-4",
    tone: "orange",
  },
  {
    id: "refleksi",
    section: "refleksi",
    name: "Penulis Refleksi",
    earnedText: "Kamu menuliskan refleksi dan janji aksi nyata.",
    howTo: "Isi Jurnal Refleksi dan Komitmen, lalu tekan Selesai.",
    path: "/refleksi",
    tone: "pink",
  },
];

/** Badges earned so far, derived from saved progress (nothing extra is stored). */
export function earnedBadgeIds(data: SessionData): BadgeId[] {
  return badges.filter((b) => data.progress[b.section].completed).map((b) => b.id);
}
