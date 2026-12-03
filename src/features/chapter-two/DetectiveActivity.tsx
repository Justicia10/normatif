import { useState, type DragEvent } from "react";
import { GripVertical, RotateCcw, Search } from "lucide-react";
import { detectiveCases, normById, norms } from "../../data/norms";
import { useSession } from "../../state/SessionContext";
import { isDetectiveCaseCorrect } from "../../state/session";
import { Feedback, SectionTitle } from "../../components/ui";
import type { NormId } from "../../types";
import { Art } from "../../art/Art";
import { playSfx } from "../../audio/sfx";
import { GlossaryText } from "../../components/GlossaryText";

const DRAG_TYPE = "text/normatif-case";

/**
 * Detektif Pelanggaran Norma.
 * Main interaction: tap/click a norm button on each case card (works with touch and keyboard).
 * Drag-and-drop onto the norm boxes is an optional extra for mouse users.
 */
export function DetectiveActivity() {
  const { data, dispatch } = useSession();
  const [dragOver, setDragOver] = useState<NormId | null>(null);
  const choices = data.chapterTwo.detectiveChoices;
  const solved = detectiveCases.filter((c) => isDetectiveCaseCorrect(data, c.id)).length;
  const allSolved = solved === detectiveCases.length;

  const choose = (caseId: string, normId: NormId) => {
    if (isDetectiveCaseCorrect(data, caseId)) return;
    const item = detectiveCases.find((c) => c.id === caseId);
    playSfx(item?.correctNormId === normId ? "correct" : "retry");
    dispatch({ type: "chooseDetective", caseId, normId });
  };

  const onDrop = (event: DragEvent, normId: NormId) => {
    event.preventDefault();
    setDragOver(null);
    const caseId = event.dataTransfer.getData(DRAG_TYPE);
    if (caseId) choose(caseId, normId);
  };

  return (
    <section className="card stack detective" aria-labelledby="detektif">
      <div className="detective__head">
        <SectionTitle id="detektif" icon={<Search />} tone="orange">
          Aktivitas Detektif Pelanggaran Norma
        </SectionTitle>
        <p className="detective__score" role="status">
          {solved} dari {detectiveCases.length} kasus terpecahkan
        </p>
      </div>
      <p className="muted">
        Baca setiap kasus. <strong>Pilih jenis norma</strong> yang dilanggar, lalu baca alasan, dampak, dan sanksinya.
        Kamu juga boleh menyeret kartu kasus ke kotak norma.
      </p>

      <ul className="drop-zones" aria-label="Kotak jenis norma (untuk seret-lepas)">
        {norms.map((norm) => {
          const placed = detectiveCases.filter((c) => choices[c.id] === norm.id && isDetectiveCaseCorrect(data, c.id));
          return (
            <li
              key={norm.id}
              className={`drop-zone${dragOver === norm.id ? " is-over" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(norm.id);
              }}
              onDragLeave={() => setDragOver((current) => (current === norm.id ? null : current))}
              onDrop={(e) => onDrop(e, norm.id)}
            >
              <span className="drop-zone__title">{norm.title}</span>
              {placed.length ? (
                placed.map((c) => (
                  <span key={c.id} className="drop-zone__item">
                    {c.text}
                  </span>
                ))
              ) : (
                <span className="drop-zone__empty">Letakkan di sini</span>
              )}
            </li>
          );
        })}
      </ul>

      <ol className="case-grid">
        {detectiveCases.map((item) => {
          const chosen = choices[item.id];
          const correct = isDetectiveCaseCorrect(data, item.id);
          const norm = normById(item.correctNormId);
          return (
            <li
              key={item.id}
              className={`case-card${correct ? " is-correct" : chosen ? " is-retry" : ""}`}
              draggable={!correct}
              onDragStart={(e) => {
                e.dataTransfer.setData(DRAG_TYPE, item.id);
                e.dataTransfer.effectAllowed = "move";
              }}
            >
              <div className="case-card__media">
                <span className="case-card__num" aria-hidden="true">
                  {item.number}
                </span>
                {!correct && <GripVertical className="case-card__grip" aria-hidden="true" />}
                <Art id={item.art} listen />
              </div>
              <div className="case-card__body">
                <h3 className="case-card__title">
                  <span className="sr-only">Kasus {item.number}: </span>
                  {item.text}
                </h3>
                <div className="choice-grid" role="group" aria-label={`Jenis norma untuk kasus: ${item.text}`}>
                  {norms.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      className={`choice choice--sm${chosen === n.id ? " is-selected" : ""}`}
                      aria-pressed={chosen === n.id}
                      disabled={correct && chosen !== n.id}
                      onClick={() => choose(item.id, n.id)}
                    >
                      {n.shortTitle}
                    </button>
                  ))}
                </div>
                {correct && (
                  <Feedback kind="success" title={`Benar! Kerja bagus! Ini ${norm.title}.`}>
                    <p>
                      <strong>Alasan:</strong> <GlossaryText text={item.reason} />
                    </p>
                    <p>
                      <strong>Dampak:</strong> <GlossaryText text={item.impact} />
                    </p>
                    <p>
                      <strong>Sanksi:</strong> {norm.consequenceOrSanction}
                    </p>
                  </Feedback>
                )}
                {chosen && !correct && (
                  <Feedback kind="retry" title="Belum tepat. Coba lagi, ya!">
                    <p>{item.hint}</p>
                    <p className="small">Kamu bisa langsung memilih jenis norma yang lain.</p>
                  </Feedback>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {allSolved && (
        <Feedback kind="success" title="Semua kasus terpecahkan!">
          Ayo diskusikan: kasus seperti ini bisa terjadi di rumah, sekolah, atau masyarakat? Apa yang bisa kamu lakukan
          agar tidak terjadi?
        </Feedback>
      )}
      {Object.keys(choices).length > 0 && (
        <div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "resetDetective" })}>
            <RotateCcw aria-hidden="true" />
            Ulangi Aktivitas Detektif
          </button>
        </div>
      )}
    </section>
  );
}
