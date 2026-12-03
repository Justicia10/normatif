import { useEffect, useState } from "react";
import { BookOpen, CircleCheck, Gavel, Scale, Sparkles } from "lucide-react";
import { norms } from "../../data/norms";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { Modal } from "../../components/Modal";
import { ChapterHero, SectionTitle, SpeakButton } from "../../components/ui";
import { DetectiveActivity } from "./DetectiveActivity";
import { isDetectiveCaseCorrect } from "../../state/session";
import { detectiveCases } from "../../data/norms";
import type { NormId } from "../../types";
import { Art } from "../../art/Art";
import { playSfx } from "../../audio/sfx";
import { normClips } from "../../audio/clips";
import { GlossaryText } from "../../components/GlossaryText";

export function ChapterTwoPage() {
  useDocumentTitle("Bab 2 — Mengenal Empat Macam Norma");
  const { data, dispatch } = useSession();
  const [openNorm, setOpenNorm] = useState<NormId | null>(null);
  useEffect(() => dispatch({ type: "visit", section: "bab-2" }), [dispatch]);

  const opened = data.chapterTwo.openedNorms;
  const active = norms.find((n) => n.id === openNorm) ?? null;
  const solved = detectiveCases.filter((c) => isDetectiveCaseCorrect(data, c.id)).length;

  const remaining: string[] = [];
  if (opened.length < norms.length) remaining.push(`buka ${norms.length - opened.length} kartu norma lagi`);
  if (solved < detectiveCases.length) remaining.push(`selesaikan ${detectiveCases.length - solved} kasus detektif`);

  return (
    <div className="page">
      <ChapterHero
        badge="2"
        eyebrow="Bab 2 · Eksplorasi Empat Macam Norma"
        title="Mengenal Empat Macam Norma"
        lead="Buka keempat kartu norma, lalu jadilah detektif yang memasangkan kasus dengan jenis normanya."
        principles={["Meaningful", "Joyful"]}
        image="detective"
      />

      <section className="stack" aria-labelledby="kartu-norma">
        <SectionTitle id="kartu-norma" icon={<BookOpen />}>
          Kartu Empat Macam Norma
        </SectionTitle>
        <p className="muted">
          Klik setiap kartu untuk membaca pengertian, sumber, contoh, dan sanksinya.{" "}
          <strong>
            {opened.length} dari {norms.length} kartu sudah dibuka.
          </strong>
        </p>
        <ul className="norm-grid">
          {norms.map((norm) => {
            const isOpened = opened.includes(norm.id);
            return (
              <li key={norm.id}>
                <button
                  type="button"
                  className={`norm-card${isOpened ? " is-opened" : ""}`}
                  onClick={() => {
                    playSfx("flip");
                    dispatch({ type: "openNorm", normId: norm.id });
                    setOpenNorm(norm.id);
                  }}
                >
                  <span className="norm-card__num" aria-hidden="true">
                    {norm.number}
                  </span>
                  <Art id={norm.art} decorative tappable={false} fit="contain" />
                  <span className="norm-card__title">{norm.title}</span>
                  <span className="norm-card__state">
                    {isOpened ? (
                      <>
                        <CircleCheck aria-hidden="true" /> Sudah dibuka
                      </>
                    ) : (
                      "Buka kartu"
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <DetectiveActivity />

      <PageNav
        nextLabel="Lanjut ke Bab 3"
        note={remaining.length ? `Agar Bab 2 tercatat selesai: ${remaining.join(" dan ")}.` : "Bab 2 selesai. Kamu detektif norma yang hebat!"}
      />

      <Modal
        open={active !== null}
        onClose={() => setOpenNorm(null)}
        title={active?.title ?? ""}
        eyebrow={`Kartu Norma ${active?.number ?? ""}`}
        size="lg"
      >
        {active && (
          <div className="norm-detail">
            <Art id={active.art} className="norm-detail__img" listen />
            <div className="stack">
              <p className="norm-detail__desc"><GlossaryText text={active.description} skip={[active.title]} /></p>
              <dl className="norm-facts">
                <div>
                  <dt>
                    <Sparkles aria-hidden="true" /> Sumber aturan
                  </dt>
                  <dd><GlossaryText text={active.source} skip={[active.title]} /></dd>
                </div>
                <div>
                  <dt>
                    <Scale aria-hidden="true" /> Contoh perilaku
                  </dt>
                  <dd><GlossaryText text={active.example} skip={[active.title]} /></dd>
                </div>
                <div>
                  <dt>
                    <Gavel aria-hidden="true" /> Konsekuensi / sanksi
                  </dt>
                  <dd><GlossaryText text={active.consequenceOrSanction} skip={[active.title]} /></dd>
                </div>
              </dl>
              <p><GlossaryText text={active.explanation} skip={[active.title]} /></p>
              <SpeakButton id={`norma-${active.id}`} clips={normClips(active)} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
