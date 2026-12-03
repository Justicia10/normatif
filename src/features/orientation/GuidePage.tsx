import { useEffect } from "react";
import { Hand, MousePointerClick, Save, Volume2 } from "lucide-react";
import { buttonGuide, learningSteps } from "../../data/curriculum";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { NumberBadge, SectionTitle } from "../../components/ui";

export function GuidePage() {
  useDocumentTitle("Petunjuk Penggunaan");
  const { dispatch } = useSession();
  useEffect(() => dispatch({ type: "visit", section: "petunjuk" }), [dispatch]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Orientasi</p>
        <h1>Petunjuk Penggunaan</h1>
        <p className="lead">Kenali tombol-tombol di NORMATIF agar belajarmu lancar.</p>
      </header>

      <section className="card stack" aria-labelledby="tombol">
        <SectionTitle id="tombol" icon={<MousePointerClick />}>
          Fungsi Tombol
        </SectionTitle>
        <ul className="button-guide">
          {buttonGuide.map((item) => (
            <li key={item.label} className="button-guide__item">
              <span className={`fake-btn fake-btn--${item.tone}`} aria-hidden="true">
                {item.label}
              </span>
              <p>
                <strong className="sr-only">{item.label}: </strong>
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid-2">
        <section className="card stack" aria-labelledby="alur">
          <SectionTitle id="alur" tone="orange">
            Alur Belajar
          </SectionTitle>
          <ol className="steps">
            {learningSteps.map((step, i) => (
              <li key={step}>
                <NumberBadge n={i + 1} tone={i % 2 ? "orange" : "navy"} />
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="card stack" aria-labelledby="tips">
          <SectionTitle id="tips">Tips Belajar</SectionTitle>
          <ul className="tips">
            <li>
              <Volume2 aria-hidden="true" />
              <span>
                Tombol <strong>Dengarkan</strong> membacakan materi jika perangkatmu mendukung. Semua materi juga tersedia
                sebagai tulisan.
              </span>
            </li>
            <li>
              <Hand aria-hidden="true" />
              <span>
                Pada aktivitas Detektif, kamu bisa <strong>mengetuk/klik</strong> pilihan. Seret-lepas hanya cara tambahan.
              </span>
            </li>
            <li>
              <Save aria-hidden="true" />
              <span>Jawabanmu tersimpan otomatis di perangkat ini, jadi aman saat pindah halaman.</span>
            </li>
          </ul>
        </section>
      </div>

      <PageNav nextLabel="Lanjut ke CP, TP, dan ITP" />
    </div>
  );
}
