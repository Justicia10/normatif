/**
 * Bab 3 — Zona Simulasi / Role Playing.
 * Dialog cerita, nama peran, panduan role playing, panduan observer, dan pesan inti
 * berasal dari bahan sumber. Deskripsi karakter, situasi, dan cara memainkan peran
 * adalah DRAF (reviewRequired) untuk ditinjau guru.
 */
import type { RoleCard, StoryPanel } from "../types";

export const chapterThree = {
  title: "Berperan sebagai Warga Cilik Kritis",
  menuTitle: "Zona Simulasi Role Playing",
  setting: "Saat jam istirahat, siswa sedang mengantre di kantin sekolah.",
  keyMessage: "Menghargai antrean adalah wujud sikap adil dan tanggung jawab sebagai warga sekolah.",
  dilemmaPrompt:
    "Cerita berhenti di sini. Temanmu memilih diam. Menurutmu, apa yang sebaiknya dilakukan agar masalah ini selesai dengan adil?",
};

export const storyPanels: StoryPanel[] = [
  {
    id: "panel-1",
    voice: "boy",
    number: 1,
    speaker: "Siswa yang menyerobot antrean",
    line: "Aku duluan, ya!",
    narration: "Seorang siswa tiba-tiba masuk ke depan antrean.",
    art: "comic-1",
  },
  {
    id: "panel-2",
    voice: "girl",
    number: 2,
    speaker: "Siswa yang sedang mengantre",
    line: "Hei, itu antrean! Kita sudah menunggu.",
    narration: "Siswa yang sedang mengantre mengingatkannya.",
    art: "comic-2",
  },
  {
    id: "panel-3",
    voice: "boy",
    number: 3,
    speaker: "Teman yang melihat kejadian",
    line: "Ah, lebih baik diam saja.",
    narration: "Teman yang melihat kejadian ragu dan memilih diam.",
    art: "comic-3",
  },
  {
    id: "panel-4",
    voice: "leader",
    number: 4,
    speaker: "Ketua kelas / penengah",
    line: "Teman-teman, yuk kita hargai antrean. Semua mendapat giliran.",
    narration: "Ketua kelas datang menengahi dan mengajak semua menghargai antrean.",
    art: "comic-4",
  },
];

export const roleCards: RoleCard[] = [
  {
    id: "penyerobot",
    voice: "boy",
    number: 1,
    title: "Siswa yang menyerobot antrean",
    art: "role-1",
    character: "Terburu-buru dan ingin cepat mendapat makanan, sehingga lupa memikirkan teman yang sudah menunggu.",
    situation: "Kamu datang ke kantin dan langsung masuk ke depan antrean.",
    line: "“Aku duluan, ya!”",
    howToPlay: [
      "Tunjukkan sikap terburu-buru saat masuk ke antrean.",
      "Dengarkan teguran temanmu. Pikirkan: apakah tindakanku adil?",
      "Pada adegan solusi, peragakan cara memperbaiki sikap, misalnya meminta maaf lalu antre di belakang.",
    ],
    reviewRequired: true,
  },
  {
    id: "pengantre",
    voice: "girl",
    number: 2,
    title: "Siswa yang sedang mengantre",
    art: "role-2",
    character: "Sabar menunggu giliran dan berani mengingatkan teman dengan cara yang baik.",
    situation: "Kamu sudah lama mengantre, lalu ada teman yang menyerobot di depanmu.",
    line: "“Hei, itu antrean! Kita sudah menunggu.”",
    howToPlay: [
      "Ingatkan temanmu dengan suara yang jelas, tetapi tidak marah-marah.",
      "Jelaskan mengapa antrean penting bagi semua orang.",
      "Pada adegan solusi, terima permintaan maaf temanmu dengan baik.",
    ],
    reviewRequired: true,
  },
  {
    id: "saksi",
    voice: "boy",
    number: 3,
    title: "Teman yang melihat kejadian",
    art: "role-3",
    character: "Melihat kejadian, tetapi ragu untuk ikut bicara karena takut atau tidak enak hati.",
    situation: "Kamu melihat temanmu menyerobot antrean dan temanmu yang lain menegurnya.",
    line: "“Ah, lebih baik diam saja.”",
    howToPlay: [
      "Tunjukkan rasa ragu: ingin membantu, tetapi bingung harus berbuat apa.",
      "Pikirkan: apakah diam saja adalah pilihan yang tepat?",
      "Pada adegan solusi, peragakan sikap peduli, misalnya mendukung teguran dengan sopan atau memanggil ketua kelas.",
    ],
    reviewRequired: true,
  },
  {
    id: "penengah",
    voice: "leader",
    number: 4,
    title: "Ketua kelas atau penengah",
    art: "role-4",
    character: "Tenang, adil, dan mampu mengajak teman-teman menyelesaikan masalah bersama.",
    situation: "Kamu melihat ada keributan kecil di antrean kantin.",
    line: "“Teman-teman, yuk kita hargai antrean. Semua mendapat giliran.”",
    howToPlay: [
      "Dekati teman-teman dengan tenang dan tidak menyalahkan siapa pun di depan umum.",
      "Ajak semua menghargai antrean dan mengingat aturan bersama.",
      "Pastikan masalah selesai dengan adil dan semua kembali rukun.",
    ],
    reviewRequired: true,
  },
];

export const roleplaySteps = [
  "Bentuk kelompok.",
  "Bagi peran.",
  "Baca karakter.",
  "Diskusikan konflik.",
  "Peragakan solusi.",
  "Evaluasi bersama.",
];

export const observerQuestions = [
  "Apakah tindakan setiap peran sesuai dengan norma?",
  "Norma apa yang dilanggar dalam cerita?",
  "Apa dampak dari pelanggaran norma tersebut?",
  "Apakah solusi yang diberikan sudah tepat? Mengapa?",
];
