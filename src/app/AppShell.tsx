import { useEffect, useRef, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Check, Home, TriangleAlert } from "lucide-react";
import { SoundToggle } from "../components/SoundToggle";
import { MusicToggle } from "../components/MusicToggle";
import { BadgeToast } from "../features/badges/BadgeToast";
import { useStopNarrationOnLeave } from "../hooks/useSpeech";
import { useSession } from "../state/SessionContext";
import { flowIndex, learningFlow } from "../lib/sections";
import { worldOf } from "../lib/theme";

/** Layout for every page after the identity form: top bar, progress, main area. */
export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { data, loadStatus, saveOk, dismissLoadNotice } = useSession();
  const mainRef = useRef<HTMLElement>(null);
  const index = flowIndex(pathname);
  useStopNarrationOnLeave(pathname);

  // Move focus to the page on navigation so keyboard and screen-reader users start at the top.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="shell" data-world={worldOf(pathname)}>
      <a className="skip-link" href="#konten">
        Lewati ke isi halaman
      </a>
      <header className="topbar">
        <div className="topbar__inner">
          <Link to="/beranda" className="brand" aria-label="NORMATIF, ke Beranda">
            <span className="brand__mark" aria-hidden="true">N</span>
            <span className="brand__text">
              <strong>NORMATIF</strong>
              <small>Pendidikan Pancasila · Kelas V</small>
            </span>
          </Link>
          {data.profile && (
            <p className="topbar__student">
              <span className="sr-only">Siswa: </span>
              {data.profile.fullName} <span aria-hidden="true">·</span> {data.profile.className}
            </p>
          )}
          <MusicToggle />
          <SoundToggle />
          <Link to="/menu" className="btn btn-primary btn-sm topbar__menu">
            <Home aria-hidden="true" />
            Menu Utama
          </Link>
        </div>
        {index >= 0 && (
          <nav className="flowbar" aria-label="Posisi belajar">
            <ol className="flowbar__list">
              {learningFlow.map((page, i) => {
                const done = page.sectionId
                  ? data.progress[page.sectionId].completed
                  : data.quiz.submittedAt !== null;
                const current = i === index;
                return (
                  <li key={page.path} data-world={worldOf(page.path)} className={`flowbar__item${current ? " is-current" : ""}${done ? " is-done" : ""}`}>
                    <Link to={page.path} aria-current={current ? "step" : undefined}>
                      <span className="flowbar__dot" aria-hidden="true">
                        {done ? <Check /> : i + 1}
                      </span>
                      <span className="flowbar__label">{page.shortTitle}</span>
                      {done && <span className="sr-only"> (selesai)</span>}
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="flowbar__mobile" aria-hidden="true">
              Langkah {index + 1} dari {learningFlow.length}: <strong>{learningFlow[index].shortTitle}</strong>
            </p>
          </nav>
        )}
      </header>

      {(loadStatus === "corrupt" || !saveOk) && (
        <div className="notice-bar" role="alert">
          <TriangleAlert aria-hidden="true" />
          {loadStatus === "corrupt" ? (
            <p>
              Data belajar lama di perangkat ini tidak dapat dibaca, jadi dimulai dari awal.{" "}
              <button type="button" className="link-btn" onClick={dismissLoadNotice}>
                Mengerti
              </button>
            </p>
          ) : (
            <p>
              Progres belum bisa disimpan di browser ini. Jangan tutup halaman sebelum memakai{" "}
              <strong>Simpan / Unduh Ringkasan</strong> di halaman Refleksi.
            </p>
          )}
        </div>
      )}

      <main id="konten" ref={mainRef} tabIndex={-1} className="main">
        <div key={pathname} className="page-enter">
          {children}
        </div>
      </main>

      <BadgeToast />

      <footer className="site-footer">
        <p>
          Progres belajarmu tersimpan di perangkat dan browser ini saja, tidak dikirim ke mana pun.
        </p>
      </footer>
    </div>
  );
}
