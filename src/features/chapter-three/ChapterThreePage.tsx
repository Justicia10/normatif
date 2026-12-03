import { useEffect, useState } from "react";
import {
  CircleCheck,
  ClipboardCheck,
  Eye,
  Lightbulb,
  ListOrdered,
  Maximize2,
  MessagesSquare,
  RotateCcw,
  Shuffle,
  Theater,
} from "lucide-react";
import { chapterThree, observerQuestions, roleCards, roleplaySteps, storyPanels } from "../../data/roleplay";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { Modal } from "../../components/Modal";
import { ChapterHero, Feedback, NumberBadge, SectionTitle, SpeakButton } from "../../components/ui";
import type { ObserverRating } from "../../types";
import { Art } from "../../art/Art";
import { playSfx } from "../../audio/sfx";
import { roleClips, storyPanelClips } from "../../audio/clips";
import { GlossaryText } from "../../components/GlossaryText";

export function ChapterThreePage() {
  useDocumentTitle("Bab 3 — Berperan sebagai Warga Cilik Kritis");
  const { data, dispatch } = useSession();
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [observerOpen, setObserverOpen] = useState(false);
  useEffect(() => dispatch({ type: "visit", section: "bab-3" }), [dispatch]);

  const step = data.chapterThree.storyStep;
  const role = roleCards.find((r) => r.id === activeRole) ?? null;
  const done = data.progress["bab-3"].completed;

  const openRole = (id: string) => {
    playSfx("flip");
    dispatch({ type: "openRole", roleId: id });
    setActiveRole(id);
  };

  return (
    <div className="page">
      <ChapterHero
        badge="3"
        eyebrow="Bab 3 · Zona Simulasi Role Playing"
        title={chapterThree.title}
        lead="Baca cerita dilema, pilih kartu peran, lalu bermain peran bersama kelompokmu di kelas."
        principles={["Meaningful", "Joyful"]}
        image="roleplay-kids"
      />

      {/* Cerita dilema: dibuka bertahap dan berhenti di titik dilema sebelum panel 4. */}
      <section className="card stack" aria-labelledby="cerita">
        <SectionTitle id="cerita" icon={<MessagesSquare />}>
          Cerita Dilema Norma
        </SectionTitle>
        <p className="muted">{chapterThree.setting}</p>
        <ol className="comic">
          {storyPanels
            .filter((panel) => panel.number <= step)
            .map((panel) => (
              <li key={panel.id} className="comic__panel">
                <Art id={panel.art} listen />
                <div className="comic__text">
                  <NumberBadge n={panel.number} />
                  <p>
                    {panel.narration}{" "}
                    <strong>
                      {panel.speaker}: “{panel.line}”
                    </strong>
                  </p>
                </div>
              </li>
            ))}
        </ol>

        {step === 3 && (
          <Feedback kind="hint" title="Titik dilema — Ayo diskusikan!">
            {chapterThree.dilemmaPrompt}
          </Feedback>
        )}
        {step === 4 && (
          <p className="key-message">
            <Lightbulb aria-hidden="true" />
            <GlossaryText text={chapterThree.keyMessage} />
          </p>
        )}

        <div className="btn-row">
          {step < 4 && (
            <button type="button" className="btn btn-cta" onClick={() => {
                playSfx("page");
                dispatch({ type: "setStoryStep", step: step + 1 });
              }}>
              {step === 3 ? "Lihat Bagaimana Penengah Menyelesaikannya" : "Lanjutkan Cerita"}
            </button>
          )}
          {step > 1 && (
            <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "setStoryStep", step: 1 })}>
              <RotateCcw aria-hidden="true" />
              Ulangi Cerita
            </button>
          )}
          <SpeakButton
            id="cerita"
            label="Dengarkan Cerita"
            clips={storyPanels.filter((p) => p.number <= step).flatMap(storyPanelClips)}
          />
        </div>
      </section>

      <section className="stack" aria-labelledby="peran">
        <div className="split-head">
          <SectionTitle id="peran" icon={<Theater />} tone="orange">
            Peran dalam Role Playing
          </SectionTitle>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => openRole(roleCards[Math.floor(Math.random() * roleCards.length)].id)}
          >
            <Shuffle aria-hidden="true" />
            Acak Peran
          </button>
        </div>
        <p className="muted">Klik kartu untuk melihat watak tokoh, situasi, dan cara memerankannya.</p>
        <ul className="role-grid">
          {roleCards.map((card) => {
            const opened = data.chapterThree.openedRoles.includes(card.id);
            return (
              <li key={card.id}>
                <button
                  type="button"
                  className={`role-card role-card--${card.number % 2 ? "orange" : "navy"}${opened ? " is-opened" : ""}`}
                  onClick={() => openRole(card.id)}
                >
                  <span className="role-card__num" aria-hidden="true">
                    {card.number}
                  </span>
                  <Art id={card.art} decorative tappable={false} fit="contain" />
                  <span className="role-card__title">
                    <span className="sr-only">Peran {card.number}: </span>
                    {card.title}
                  </span>
                  {opened && (
                    <span className="role-card__seen">
                      <CircleCheck aria-hidden="true" /> Sudah dibaca
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="grid-2">
        <section className="card stack" aria-labelledby="panduan-rp">
          <SectionTitle id="panduan-rp" icon={<ListOrdered />}>
            Panduan Role Playing
          </SectionTitle>
          <ol className="steps">
            {roleplaySteps.map((s, i) => (
              <li key={s}>
                <NumberBadge n={i + 1} />
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="card card--orange stack" aria-labelledby="panduan-obs">
          <div className="split-head">
            <SectionTitle id="panduan-obs" icon={<Eye />} tone="orange">
              Panduan Observer
            </SectionTitle>
            <button type="button" className="btn btn-soft btn-sm" onClick={() => setObserverOpen(true)}>
              <Maximize2 aria-hidden="true" />
              Tampilkan Besar
            </button>
          </div>
          <ul className="observer-list">
            {observerQuestions.map((q) => (
              <li key={q}><GlossaryText text={q} /></li>
            ))}
          </ul>
        </section>
      </div>

      <ObserverSheet />

      <section className={`card stack done-box${done ? " is-done" : ""}`} aria-labelledby="selesai-bab3">
        <h2 id="selesai-bab3" className="done-box__title">
          Sudah bermain peran dan mendiskusikannya bersama?
        </h2>
        <p className="muted">
          Role playing dilakukan langsung di kelas bersama guru. Tandai selesai setelah kelompokmu memperagakan solusi dan
          mengevaluasinya bersama.
        </p>
        <div className="btn-row">
          {done ? (
            <>
              <span className="done-tag">
                <CircleCheck aria-hidden="true" /> Bab 3 sudah ditandai selesai
              </span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "setChapterThreeDone", done: false })}>
                Batalkan tanda selesai
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-success" onClick={() => {
                playSfx("correct");
                dispatch({ type: "setChapterThreeDone", done: true });
              }}>
              <CircleCheck aria-hidden="true" />
              Selesai
            </button>
          )}
        </div>
      </section>

      <PageNav nextLabel="Lanjut ke Bab 4" />

      <Modal
        open={role !== null}
        onClose={() => setActiveRole(null)}
        title={role ? role.title : ""}
        eyebrow={role ? `Kartu Peran ${role.number}` : undefined}
        tone={role && role.number % 2 ? "orange" : "navy"}
        size="lg"
      >
        {role && (
          <div className="role-detail">
            <Art id={role.art} listen />
            <div className="stack">
              <p className="role-detail__line">{role.line}</p>
              <dl className="norm-facts">
                <div>
                  <dt>Watak tokoh</dt>
                  <dd>{role.character}</dd>
                </div>
                <div>
                  <dt>Situasi</dt>
                  <dd>{role.situation}</dd>
                </div>
              </dl>
              <div>
                <p className="label">Cara memerankan:</p>
                <ul className="bullets">
                  {role.howToPlay.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
              <SpeakButton
                id={`peran-${role.id}`}
                clips={roleClips(role)}
              />
            </div>
          </div>
        )}
      </Modal>

      <Modal open={observerOpen} onClose={() => setObserverOpen(false)} title="Panduan Observer" tone="orange" size="lg">
        <ol className="observer-big">
          {observerQuestions.map((q) => (
            <li key={q}><GlossaryText text={q} /></li>
          ))}
        </ol>
      </Modal>
    </div>
  );
}

/** Lembar pengamatan sederhana untuk kelompok pengamat dan guru. Tersimpan otomatis. */
function ObserverSheet() {
  const { data, dispatch } = useSession();
  const ratings = data.chapterThree.observerRatings;
  const options: Array<{ value: ObserverRating; label: string }> = [
    { value: "sesuai", label: "Sesuai norma" },
    { value: "belum-sesuai", label: "Belum sesuai" },
  ];

  return (
    <section className="card stack" aria-labelledby="lembar-obs">
      <SectionTitle id="lembar-obs" icon={<ClipboardCheck />}>
        Lembar Pengamatan
      </SectionTitle>
      <p className="muted">Untuk kelompok pengamat bersama guru. Isian tersimpan otomatis dan ikut dalam ringkasan.</p>
      <div className="table-wrap">
        <table className="obs-table">
          <caption className="sr-only">Apakah tindakan setiap peran sesuai dengan norma?</caption>
          <thead>
            <tr>
              <th scope="col">Peran</th>
              <th scope="col">Apakah tindakannya sesuai norma?</th>
            </tr>
          </thead>
          <tbody>
            {roleCards.map((role) => (
              <tr key={role.id}>
                <th scope="row">
                  {role.number}. {role.title}
                </th>
                <td>
                  <div className="choice-row" role="group" aria-label={`Penilaian untuk ${role.title}`}>
                    {options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={`choice choice--sm${ratings[role.id] === opt.value ? " is-selected" : ""}`}
                        aria-pressed={ratings[role.id] === opt.value}
                        onClick={() =>
                          dispatch({
                            type: "rateObserver",
                            roleId: role.id,
                            value: ratings[role.id] === opt.value ? null : opt.value,
                          })
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="notes-grid">
        {observerQuestions.slice(1).map((q, i) => (
          <div className="field" key={q}>
            <label htmlFor={`obs-${i + 1}`}>{q}</label>
            <textarea
              id={`obs-${i + 1}`}
              rows={3}
              maxLength={800}
              placeholder="Catatan pengamat..."
              value={data.chapterThree.observerNotes[i + 1] ?? ""}
              onChange={(e) => dispatch({ type: "setObserverNote", index: i + 1, text: e.target.value })}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
