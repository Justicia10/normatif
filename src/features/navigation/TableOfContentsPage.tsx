import { Link } from "react-router-dom";
import { BookMarked, CheckCircle2, Circle, CircleDot } from "lucide-react";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { learningFlow } from "../../lib/sections";
import { PageNav } from "../../components/PageNav";

export function TableOfContentsPage() {
  useDocumentTitle("Daftar Isi");
  const { data } = useSession();

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Menu Utama</p>
        <h1>Daftar Isi</h1>
        <p className="lead">Pilih bagian yang ingin kamu buka. Kamu boleh belajar berurutan atau langsung ke bab tertentu.</p>
      </header>

      <ol className="toc">
        {learningFlow.map((page, i) => {
          const progress = page.sectionId ? data.progress[page.sectionId] : null;
          const done = progress ? progress.completed : data.quiz.submittedAt !== null;
          const opened = progress ? progress.visited : data.quiz.submittedAt !== null;
          return (
            <li key={page.path}>
              <Link to={page.path} className={`toc__item${done ? " is-done" : ""}`}>
                <span className="toc__num" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="toc__title">{page.title}</span>
                <span className="toc__status">
                  {done ? <CheckCircle2 aria-hidden="true" /> : opened ? <CircleDot aria-hidden="true" /> : <Circle aria-hidden="true" />}
                  {done ? "Selesai" : opened ? "Sudah dibuka" : "Belum dibuka"}
                </span>
              </Link>
            </li>
          );
        })}
        <li>
          <Link to="/glosarium" className="toc__item">
            <span className="toc__num" aria-hidden="true">
              <BookMarked />
            </span>
            <span className="toc__title">Glosarium</span>
            <span className="toc__status">Kamus istilah</span>
          </Link>
        </li>
      </ol>

      <PageNav backTo="/menu" nextTo="/petunjuk" nextLabel="Mulai dari Petunjuk" />
    </div>
  );
}
