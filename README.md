# NORMATIF — Norma Interaktif dan Edukatif

Bahan ajar digital interaktif Pendidikan Pancasila Kelas V SD (Fase C). Aplikasi berjalan sepenuhnya di browser:
tanpa backend, login, ataupun analitik. Progres disimpan di `localStorage` dengan key `normatif:v1:session`.

## Menjalankan

```bash
npm install
npm run dev        # server pengembangan (http://localhost:5173)
npm test           # Vitest (unit + integrasi)
npm run lint       # ESLint
npm run build      # typecheck + build produksi ke dist/
npm run preview    # menjalankan hasil build
```

Hasil `dist/` dapat dibuka dari web server statis apa pun, termasuk dari subfolder, karena memakai `base: "./"`.
Font Nunito, gambar, suara, dan video dibundel lokal, jadi aplikasi tidak memerlukan CDN. Alamat halaman memakai tanda
`#`, misalnya `.../#/bab-1`, supaya halaman tetap terbuka saat di-refresh di hosting statis.

## Publikasi (GitHub Pages)

Setiap push ke branch `main` menjalankan `.github/workflows/deploy.yml`. Workflow ini menjalankan lint, test, dan build,
lalu memublikasikan `dist/` ke GitHub Pages. Di Settings → Pages repository, Source harus disetel ke "GitHub Actions".

## Alur

Cover → Identitas (nama + kelas) → Beranda (dengan tautan Profil Pengembang) → Menu Utama → Petunjuk → CP/TP/ITP → Bab 1 → Bab 2 → Bab 3 → Bab 4 (kuis)
→ Hasil (skor ≥ 75: apresiasi; < 75: remedial) → Jurnal Refleksi dan Komitmen. Glosarium dapat dibuka dari menu. Profil pengembang ada di `src/data/developer.ts`.

## Lokasi konten (untuk revisi guru/pengembang)

| Konten | File |
|---|---|
| CP, TP, ITP, prinsip Pembelajaran Mendalam | `src/data/curriculum.ts` |
| Bab 1: fenomena, pertanyaan pemantik, konsep | `src/data/chapterOne.ts` |
| Bab 2: empat norma dan kasus Detektif | `src/data/norms.ts` |
| Bab 3: cerita dilema, role cards, panduan | `src/data/roleplay.ts` |
| Bab 4: bank soal dan ambang kelulusan | `src/data/quiz.ts` |
| Jurnal refleksi | `src/data/reflection.ts` |
| Glosarium | `src/data/glossary.ts` |

Untuk menambah soal (5–10 atau lebih), tambahkan objek ke `quizQuestions`. Skor dihitung oleh satu fungsi
(`src/lib/scoring.ts`), jadi menu, halaman hasil, dan ringkasan selalu memakai angka yang sama.

## Ilustrasi, animasi, dan suara

- **Ilustrasi** adalah gambar kartun SVG buatan sendiri yang bergerak ringan, seperti berkedip, melambai, awan bergeser, dan lampu
  lalu lintas berkedip. Bagian gambar ada di `src/art/kit.tsx`, adegannya di `src/art/scenes.tsx`, dan keterangan tiap gambar di
  `src/art/catalog.ts`. Saat `npm run dev`, semua gambar dapat dilihat di `/#/galeri-ilustrasi` (halaman ini tidak ikut ke build
  produksi).
- **Efek suara** (benar, coba lagi, buka kartu, sorak, dan suara tiap gambar saat diketuk) dibuat langsung oleh browser
  (Web Audio), tanpa file maupun internet. Tombol speaker di bilah atas mematikan atau menyalakan efek suara.
- **Narasi suara anak** berupa 88 file MP3 di `public/audio/`. Suaranya dibuat dengan suara neural Microsoft Bahasa Indonesia
  (Gadis untuk narator dan tokoh perempuan, Ardi untuk tokoh laki-laki) dengan nada dinaikkan agar terdengar seperti anak-anak.
  Tokoh cerita Bab 3 masing-masing punya suara sendiri. Karena berupa file, narasi tetap berjalan tanpa internet.
  - Jika ada teks yang diubah, buat ulang suaranya dengan `npm run narration:export`, lalu
    `python scripts/generate_audio.py`. Langkah ini perlu internet dan `pip install edge-tts`. Hanya teks materi yang dikirim
    ke layanan suara Microsoft, tanpa data siswa. Hanya klip yang teksnya berubah yang dibuat ulang.
  - Untuk memakai rekaman suara anak asli, ganti file MP3 di `public/audio/` dengan nama yang sama. Daftar ID klip ada di
    `scripts/narration.json`.
  - Jika sebuah file tidak tersedia, aplikasi kembali memakai suara browser (yang bisa terdengar kaku bila browser tidak punya
    suara Bahasa Indonesia).
- **Teks menyala saat dibacakan.** Selama narasi berjalan, kalimat yang sedang dibaca muncul di bilah bawah layar, dan
  kata yang sedang diucapkan diberi warna. Waktu tiap kata disimpan di `src/audio/timings.ts`, yang dibuat otomatis oleh
  `scripts/generate_audio.py`. Jika kamu mengganti sebuah MP3 dengan rekaman sendiri, hapus entri klip itu dari `timings.ts`.
  Narasi tetap jalan, hanya tanpa sorotan kata. Pada suara browser, sorotan mengikuti kata bila browser mendukungnya.
- **Istilah yang bisa diketuk.** Istilah glosarium di teks materi (Orientasi, Bab 1, Bab 2, Detektif, dan Bab 3) diberi garis
  titik-titik. Jika diketuk, artinya muncul di kotak kecil tanpa meninggalkan halaman, lengkap dengan tombol Dengarkan dan
  tautan ke Glosarium. Pencocokan istilah ada di `src/lib/glossaryTerms.ts`.
- **Lencana per bab.** Ada lima lencana: Pengamat Cermat, Detektif Norma, Warga Cilik Kritis, Pemberani Tantangan, dan
  Penulis Refleksi (`src/data/badges.ts`).
  - Lencana dihitung dari progres yang sudah tersimpan, jadi tidak ada data tambahan. Lencana muncul di "Koleksi Lencanaku"
    pada Menu Utama, dan pemberitahuan kecil tampil saat siswa mendapat lencana baru.
  - Lencana hanya mencatat langkah siswa sendiri, tanpa poin, peringkat, atau perbandingan dengan siswa lain.
  - Lencana Bab 4 diberikan karena siswa menyelesaikan kuis, berapa pun skornya.
- **Video animasi pemantik Bab 1** (`public/video/pemantik.mp4`, 1 menit 19 detik, dengan teks `pemantik.vtt`).
  - Bahan sumber tidak menyertakan video, jadi video ini adalah animasi ilustrasi buatan sendiri. Isinya adegan kartun
    Bab 1 dan contoh pelanggaran lalu lintas dari bahan, dengan narasi suara anak dan teks yang menyala per kata.
  - Video ditutup dengan tiga pertanyaan pemantik dari bahan sumber. Narasi sengaja tidak menyebut adegan mana yang
    "tertib", supaya siswa sendiri yang menilainya di bawah video.
  - Naskahnya ada di `src/data/pemantikFilm.ts` dan masih berupa draf untuk ditinjau guru.
  - Cara membuat ulang: jalankan `npm run dev`, lalu `npm run narration:export`, lalu `python scripts/make_film.py`.
    Langkah ini membutuhkan `pip install edge-tts playwright imageio-ffmpeg` dan Microsoft Edge. Jangan mengubah file
    selama video dibuat, karena halaman akan dimuat ulang.
- **Musik latar** (`public/audio/music/ambient.mp3`, 64 detik, diputar berulang tanpa jeda).
  - Musiknya ciptaan sendiri: dibuat dengan `python scripts/make_music.py`, tanpa sampel atau musik dari internet.
  - Musik mulai pada klik, sentuhan, atau tombol keyboard pertama, karena browser tidak mengizinkan suara sebelum
    ada interaksi. Musik menemani semua halaman dengan volume pelan.
  - Musik otomatis mengecil saat narasi atau video sedang diputar.
  - Tombol musik ada di bilah atas, dan di pojok kanan atas pada halaman cover dan identitas. Pilihan nyala/mati diingat
    di perangkat (`normatif:v1:music`).
  - Catatan: `CLAUDE.md` melarang musik otomatis, tetapi pengembang meminta musik latar. Jalan tengahnya: musik tidak
    berbunyi sebelum ada interaksi, volumenya rendah, dan selalu bisa dimatikan.
- **Pakaian tokoh berkerudung.** Setiap tokoh berkerudung otomatis memakai baju lengan panjang dan rok panjang
  (`Kid` di `src/art/kit.tsx`), sehingga konsisten di semua ilustrasi dan video.
- Semua animasi berhenti jika perangkat memakai pengaturan "kurangi gerakan" (`prefers-reduced-motion`).

## Konten yang perlu divalidasi guru

Item bertanda `reviewRequired: true` di folder `src/data/` adalah draf. Penanda ini tidak ditampilkan kepada siswa.

1. **Sumber aturan dan konsekuensi/sanksi empat norma** (`norms.ts`). Bahan sumber hanya memuat contoh pelanggaran,
   sedangkan sumber dan sanksi masih berupa draf umum.
2. **Alasan dan dampak kasus Detektif** (`norms.ts`).
3. **Deskripsi karakter role cards** (`roleplay.ts`). Dialog cerita diambil persis dari bahan sumber.
4. **Pembahasan tiap soal kuis** (`quiz.ts`). Soal, pilihan jawaban, dan kunci (B, B, C, A, D) berasal dari PDF.
5. **Pemetaan indikator berpikir kritis.** `indicatorTags` masih kosong, sehingga aplikasi tidak menampilkan skor
   per indikator. Lima soal awal belum mewakili keenam indikator secara seimbang.
6. **Definisi glosarium** (`glossary.ts`). Definisi ini juga muncul saat istilah di teks materi diketuk.
7. **Naskah narasi video pemantik Bab 1** (`pemantikFilm.ts`). Pertanyaan penutupnya diambil dari bahan sumber.

## Aset yang belum tersedia

- **Video pemantik asli dari guru.** Saat ini Bab 1 memakai video animasi buatan sendiri. Jika guru punya video sendiri, ganti
  `videoSrc`, `videoCaptionsSrc`, dan `videoPosterSrc` di `src/data/chapterOne.ts`.
- **Logo institusi.** Logo tidak dipakai karena file logo resmi tidak tersedia.
- **Rekaman suara anak asli.** Narasi saat ini adalah suara sintetis (TTS) bernada anak, bukan rekaman anak sungguhan.
