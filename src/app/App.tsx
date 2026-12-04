import { useEffect, type ReactNode } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useSession } from "../state/SessionContext";
import { AppShell } from "./AppShell";
import { CoverPage } from "../features/cover/CoverPage";
import { IdentityPage } from "../features/identity/IdentityPage";
import { MainMenuPage } from "../features/navigation/MainMenuPage";
import { TableOfContentsPage } from "../features/navigation/TableOfContentsPage";
import { GuidePage } from "../features/orientation/GuidePage";
import { OrientationPage } from "../features/orientation/OrientationPage";
import { ChapterOnePage } from "../features/chapter-one/ChapterOnePage";
import { ChapterTwoPage } from "../features/chapter-two/ChapterTwoPage";
import { ChapterThreePage } from "../features/chapter-three/ChapterThreePage";
import { QuizPage } from "../features/quiz/QuizPage";
import { ResultPage } from "../features/quiz/ResultPage";
import { ReflectionPage } from "../features/reflection/ReflectionPage";
import { GlossaryPage } from "../features/glossary/GlossaryPage";
import { HomePage } from "../features/home/HomePage";
import { DeveloperPage } from "../features/home/DeveloperPage";
import { PrintSummary } from "../components/PrintSummary";
import { Backdrop } from "../components/Backdrop";
import { ReadingBar } from "../components/ReadingBar";
import { Gallery } from "../art/Gallery";
import { MusicToggle } from "../components/MusicToggle";
import { initMusic } from "../audio/music";
import { FilmStage } from "../art/FilmStage";

/** Learning pages need the student's name and class first (L-02 before L-03). */
function RequireProfile({ children }: { children: ReactNode }) {
  const { data } = useSession();
  const location = useLocation();
  if (!data.profile) return <Navigate to="/identitas" replace state={{ from: location.pathname }} />;
  return <AppShell>{children}</AppShell>;
}

function NotFound() {
  return (
    <div className="page">
      <section className="card empty-state">
        <h1>Halaman tidak ditemukan</h1>
        <p>Sepertinya kamu tersesat. Yuk, kembali ke Menu Utama.</p>
        <Link to="/menu" className="btn btn-primary">
          Menu Utama
        </Link>
      </section>
    </div>
  );
}

const guarded: Array<[string, ReactNode]> = [
  ["/beranda", <HomePage />],
  ["/pengembang", <DeveloperPage />],
  ["/menu", <MainMenuPage />],
  ["/daftar-isi", <TableOfContentsPage />],
  ["/petunjuk", <GuidePage />],
  ["/orientasi", <OrientationPage />],
  ["/bab-1", <ChapterOnePage />],
  ["/bab-2", <ChapterTwoPage />],
  ["/bab-3", <ChapterThreePage />],
  ["/bab-4", <QuizPage />],
  ["/hasil", <ResultPage />],
  ["/refleksi", <ReflectionPage />],
  ["/glosarium", <GlossaryPage />],
];

export function App() {
  const { pathname } = useLocation();
  useEffect(() => initMusic(), []);
  // Pages without the top bar get a small floating music switch.
  const bare = pathname === "/" || pathname === "/identitas";

  return (
    <>
      <div className="screen-only">
        <Backdrop />
        <Routes>
          <Route path="/" element={<CoverPage />} />
          <Route path="/identitas" element={<IdentityPage />} />
          {import.meta.env.DEV && <Route path="/galeri-ilustrasi" element={<Gallery />} />}
          {import.meta.env.DEV && <Route path="/film-pemantik" element={<FilmStage />} />}
          {guarded.map(([path, element]) => (
            <Route key={path} path={path} element={<RequireProfile>{element}</RequireProfile>} />
          ))}
          <Route
            path="*"
            element={
              <RequireProfile>
                <NotFound />
              </RequireProfile>
            }
          />
        </Routes>
        <ReadingBar />
        {bare && <MusicToggle className="music-toggle--floating" />}
      </div>
      <PrintSummary />
    </>
  );
}
