import { useEffect } from "react";
import { ArrowRight, Flag, Goal, Target } from "lucide-react";
import {
  capaianPembelajaran,
  deepLearningPrinciples,
  indikatorTujuan,
  learningStages,
  tujuanPembelajaran,
} from "../../data/curriculum";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { NumberBadge, SectionTitle } from "../../components/ui";
import { GlossaryText } from "../../components/GlossaryText";

export function OrientationPage() {
  useDocumentTitle("CP, TP, dan ITP");
  const { dispatch } = useSession();
  useEffect(() => dispatch({ type: "visit", section: "orientasi" }), [dispatch]);

  return (
    <div className="page">
      <header className="page-head">
        <p className="eyebrow">Orientasi Pembelajaran</p>
        <h1>Kenali Tujuan, Pahami Arah, Siap Belajar Bermakna!</h1>
      </header>

      <section className="card stack" aria-labelledby="cp">
        <SectionTitle id="cp" icon={<Flag />}>
          Capaian Pembelajaran (CP)
        </SectionTitle>
        <p className="quote"><GlossaryText text={capaianPembelajaran} /></p>
      </section>

      <section className="card stack" aria-labelledby="tp">
        <SectionTitle id="tp" icon={<Goal />} tone="orange">
          Tujuan Pembelajaran (TP)
        </SectionTitle>
        <p className="quote quote--orange"><GlossaryText text={tujuanPembelajaran} /></p>
      </section>

      <section className="stack" aria-labelledby="itp">
        <SectionTitle id="itp" icon={<Target />}>
          Indikator Tujuan Pembelajaran (ITP)
        </SectionTitle>
        <ol className="itp-grid">
          {indikatorTujuan.map((item) => (
            <li key={item.number} className="itp-card">
              <div className="itp-card__head">
                <NumberBadge n={item.number} tone={item.number % 2 ? "navy" : "orange"} />
                <div>
                  <h3>{item.label}</h3>
                  <p className="itp-card__stage">
                    {item.stage} · {item.chapter}
                  </p>
                </div>
              </div>
              <p><GlossaryText text={item.text} /></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="card stack" aria-labelledby="tahap">
        <SectionTitle id="tahap" tone="orange">
          Tahapan Pembelajaran Mendalam
        </SectionTitle>
        <ol className="stage-flow">
          {learningStages.map((stage, i) => (
            <li key={stage.title} className="stage-flow__item">
              <p className="stage-flow__title">{stage.title}</p>
              <p className="stage-flow__principle">{stage.principle}</p>
              <p><GlossaryText text={stage.text} /></p>
              <p className="stage-flow__chapters">{stage.chapters}</p>
              {i < learningStages.length - 1 && <ArrowRight className="stage-flow__arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        <ul className="principles">
          {deepLearningPrinciples.map((p) => (
            <li key={p.title}>
              <strong>
                {p.title} <span>({p.subtitle})</span>
              </strong>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <PageNav nextLabel="Mulai Bab 1" />
    </div>
  );
}
