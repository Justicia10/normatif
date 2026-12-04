import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  CheckCircle2,
  Circle,
  ClipboardList,
  Compass,
  Drama,
  Lightbulb,
  ListOrdered,
  NotebookPen,
  Search,
  UserRoundCog,
  type LucideIcon,
} from "lucide-react";
import { ConfirmDialog } from "../../components/Modal";
import { BadgeShelf } from "../badges/BadgeShelf";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { learningFlow, sectionIds } from "../../lib/sections";
import { scoreQuiz } from "../../lib/scoring";
import { quizQuestions } from "../../data/quiz";
import type { SectionId } from "../../types";
import { Art } from "../../art/Art";
import { worldOf } from "../../lib/theme";

type MenuItem = {
  to: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  section?: SectionId;
  tone: "navy" | "orange" | "sky";
};

/** Same eight entries and order as the source "Menu Utama". */
const menuItems: MenuItem[] = [
  { to: "/daftar-isi", title: "Daftar Isi", subtitle: "Lihat semua bagian", icon: ListOrdered, tone: "sky" },
  { to: "/orientasi", title: "CP, TP, dan ITP", subtitle: "Tujuan belajar", icon: ClipboardList, section: "orientasi", tone: "sky" },
  { to: "/bab-1", title: "Bab 1", subtitle: "Fenomena dan Konsep Dasar Norma", icon: Lightbulb, section: "bab-1", tone: "navy" },
  { to: "/bab-2", title: "Bab 2", subtitle: "Eksplorasi Empat Macam Norma", icon: Search, section: "bab-2", tone: "navy" },
  { to: "/petunjuk", title: "Petunjuk Penggunaan", subtitle: "Cara memakai NORMATIF", icon: Compass, section: "petunjuk", tone: "sky" },
  { to: "/bab-3", title: "Bab 3", subtitle: "Zona Simulasi Role Playing", icon: Drama, section: "bab-3", tone: "navy" },
  { to: "/bab-4", title: "Bab 4", subtitle: "Kuis Evaluasi Berpikir Kritis", icon: BookOpenText, section: "bab-4", tone: "orange" },
  { to: "/glosarium", title: "Glosarium", subtitle: "Kamus istilah", icon: BookMarked, tone: "sky" },
];

export function MainMenuPage() {
  useDocumentTitle("Menu Utama");
  const { data, resetSession } = useSession();
  const navigate = useNavigate();
  const [confirmReset, setConfirmReset] = useState(false);

  const completed = sectionIds.filter((id) => data.progress[id].completed).length;
  const percent = Math.round((completed / sectionIds.length) * 100);
  const nextPage =
    learningFlow.find((page) => (page.sectionId ? !data.progress[page.sectionId].completed : false)) ?? null;
  const result = data.quiz.submittedAt ? scoreQuiz(quizQuestions, data.quiz.answers) : null;

  return (
    <div className="page menu-page">
      <section className="menu-hero">
        <div className="menu-hero__text">
          <p className="eyebrow eyebrow--light">Menu Utama</p>
          <h1 className="menu-hero__title">
            Halo, <span>{data.profile?.fullName.split(" ")[0]}</span>!
          </h1>
          <p className="menu-hero__lead">Mari belajar Pancasila dengan seru dan bermakna!</p>

          <div className="progress-card">
            <div className="progress-card__head">
              <span>Progres belajarmu</span>
              <strong>
                {completed} dari {sectionIds.length} bagian selesai
              </strong>
            </div>
            <div
              className="progress"
              role="progressbar"
              aria-label="Progres belajar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={percent}
            >
              <span style={{ width: `${percent}%` }} />
            </div>
            {result && (
              <p className="progress-card__quiz">
                Skor kuis terakhir: <strong>{result.score}</strong> ({result.correct}/{result.total} benar)
              </p>
            )}
            {nextPage ? (
              <Link to={nextPage.path} className="btn btn-cta">
                {completed === 0 ? "Mulai dari " : "Lanjutkan: "}
                {nextPage.shortTitle}
                <ArrowRight aria-hidden="true" />
              </Link>
            ) : (
              <p className="progress-card__done">
                <CheckCircle2 aria-hidden="true" /> Semua bagian sudah selesai. Hebat!
              </p>
            )}
          </div>
        </div>
        <Art id="menu-guide" className="menu-hero__img" decorative />
      </section>

      <nav aria-labelledby="menu-heading">
        <h2 id="menu-heading" className="sr-only">
          Pilih menu
        </h2>
        <ul className="menu-grid">
          {menuItems.map((item) => {
            const progress = item.section ? data.progress[item.section] : null;
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link to={item.to} className={`menu-card menu-card--${item.tone}`} data-world={worldOf(item.to)}>
                  <span className="menu-card__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="menu-card__title">{item.title}</span>
                  {item.subtitle && <span className="menu-card__subtitle">{item.subtitle}</span>}
                  {progress && (
                    <span className={`status-pill${progress.completed ? " status-pill--done" : progress.visited ? " status-pill--open" : ""}`}>
                      {progress.completed ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                      {progress.completed ? "Selesai" : progress.visited ? "Sudah dibuka" : "Belum dibuka"}
                    </span>
                  )}
                  <span className="menu-card__go" aria-hidden="true">
                    <ArrowRight />
                  </span>
                </Link>
              </li>
            );
          })}
          <li>
            <Link to="/refleksi" className="menu-card menu-card--orange" data-world="refleksi">
              <span className="menu-card__icon" aria-hidden="true">
                <NotebookPen />
              </span>
              <span className="menu-card__title">Jurnal Refleksi</span>
              <span className="menu-card__subtitle">Refleksi dan janji aksi nyata</span>
              <span
                className={`status-pill${data.progress.refleksi.completed ? " status-pill--done" : data.progress.refleksi.visited ? " status-pill--open" : ""}`}
              >
                {data.progress.refleksi.completed ? <CheckCircle2 aria-hidden="true" /> : <Circle aria-hidden="true" />}
                {data.progress.refleksi.completed ? "Selesai" : data.progress.refleksi.visited ? "Sudah dibuka" : "Belum dibuka"}
              </span>
              <span className="menu-card__go" aria-hidden="true">
                <ArrowRight />
              </span>
            </Link>
          </li>
        </ul>
      </nav>

      <BadgeShelf />

      <section className="session-box" aria-labelledby="session-heading">
        <div>
          <h2 id="session-heading">Sesi belajar di perangkat ini</h2>
          <p>
            Progres, jawaban kuis, dan jurnal tersimpan di browser perangkat ini. Bila perangkat dipakai bergantian,
            gunakan <strong>Ganti Siswa</strong> agar data tidak tercampur.
          </p>
        </div>
        <div className="session-box__actions">
          <Link to="/identitas" className="btn btn-outline btn-sm">
            Ubah Nama/Kelas
          </Link>
          <button type="button" className="btn btn-danger-outline btn-sm" onClick={() => setConfirmReset(true)}>
            <UserRoundCog aria-hidden="true" />
            Ganti Siswa
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Ganti siswa?"
        danger
        confirmLabel="Ya, hapus dan ganti siswa"
        cancelLabel="Batal"
        message={
          <>
            <p>
              Semua data <strong>{data.profile?.fullName}</strong> di perangkat ini akan dihapus: identitas, progres,
              jawaban kuis, dan jurnal refleksi.
            </p>
            <p>Jika ingin menyimpannya, gunakan dulu “Simpan / Unduh Ringkasan” di halaman Refleksi.</p>
          </>
        }
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          setConfirmReset(false);
          resetSession();
          navigate("/identitas", { replace: true });
        }}
      />
    </div>
  );
}
