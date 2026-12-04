import { useEffect, useState } from "react";
import { BookOpen, CircleCheck, CircleHelp, Eye, ListChecks, MessageCircleQuestion, ShieldCheck, Target, Users } from "lucide-react";
import {
  chapterOne,
  normConcepts,
  normFlow,
  pemantikDiscussion,
  pemantikQuestions,
  phenomenonScenes,
  whatIsNorm,
} from "../../data/chapterOne";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { Modal } from "../../components/Modal";
import { ChapterHero, Feedback, NumberBadge, SectionTitle, SpeakButton } from "../../components/ui";
import type { SceneJudgement } from "../../types";
import { Art } from "../../art/Art";
import { playSfx } from "../../audio/sfx";
import { discussionClips, whatIsNormClips } from "../../audio/clips";
import { stopNarrator } from "../../audio/voice";
import { duckMusic } from "../../audio/music";
import { GlossaryText } from "../../components/GlossaryText";

const conceptIcons = { pengertian: BookOpen, tujuan: Target, manfaat: Users, pentingnya: ShieldCheck } as const;

export function ChapterOnePage() {
  useDocumentTitle("Bab 1 — Mengapa Hidup Membutuhkan Aturan?");
  const { data, dispatch } = useSession();
  const [modal, setModal] = useState<"apa" | "pembahasan" | null>(null);
  useEffect(() => dispatch({ type: "visit", section: "bab-1" }), [dispatch]);

  // If the page is left while the video plays, let the background music return to normal.
  useEffect(() => () => duckMusic("video", false), []);
  const judged = phenomenonScenes.filter((s) => data.chapterOne.sceneJudgements[s.id]).length;
  const judgedRight = phenomenonScenes.filter((s) => data.chapterOne.sceneJudgements[s.id] === s.answer).length;
  const remaining: string[] = [];
  if (judgedRight < phenomenonScenes.length) remaining.push("tentukan semua adegan dengan tepat");
  if (!data.chapterOne.discussionViewed) remaining.push("buka Lihat Pembahasan");

  return (
    <div className="page">
      <ChapterHero
        badge="1"
        eyebrow="Bab 1 · Fenomena dan Konsep Dasar Norma"
        title={chapterOne.title}
        lead="Amati kejadian di sekitar sekolah, pikirkan pertanyaan pemantik, lalu pahami arti norma."
        principles={["Mindful", "Meaningful"]}
      />

      {/* Pemantik: animated illustration video (local file), then the scene-judging activity. */}
      <section className="card stack" aria-labelledby="pemantik-visual">
        <SectionTitle id="pemantik-visual" icon={<Eye />}>
          {chapterOne.videoSrc ? "Video Animasi Pemantik" : "Ayo Amati! Ilustrasi Kehidupan di Sekolah"}
        </SectionTitle>
        {chapterOne.videoSrc && (
          <>
            <p className="muted">Tonton video animasi ini. Perhatikan apa yang dilakukan setiap orang.</p>
            <video
              className="video"
              controls
              preload="metadata"
              playsInline
              poster={chapterOne.videoPosterSrc}
              src={chapterOne.videoSrc}
              onPlay={() => {
                stopNarrator();
                duckMusic("video", true);
              }}
              onPause={() => duckMusic("video", false)}
              onEnded={() => duckMusic("video", false)}
            >
              {chapterOne.videoCaptionsSrc && (
                <track kind="captions" srcLang="id" label="Bahasa Indonesia" src={chapterOne.videoCaptionsSrc} />
              )}
              Browser ini belum bisa memutar video. Kamu tetap bisa mengamati gambar-gambar di bawah ini.
            </video>
          </>
        )}
        <p className="muted">
          {chapterOne.videoSrc ? "Sekarang, perhatikan" : "Perhatikan"} empat gambar ilustrasi berikut. Untuk setiap adegan,
          pilih: apakah kejadiannya <strong>tertib</strong> atau <strong>tidak tertib</strong>?
        </p>
        <ol className="scene-grid">
          {phenomenonScenes.map((scene, i) => (
            <SceneCard
              key={scene.id}
              index={i + 1}
              scene={scene}
              value={data.chapterOne.sceneJudgements[scene.id]}
              onJudge={(value) => {
                playSfx(value === scene.answer ? "correct" : "retry");
                dispatch({ type: "judgeScene", sceneId: scene.id, value });
              }}
            />
          ))}
        </ol>
        {judged === phenomenonScenes.length && (
          <Feedback kind="info" title="Coba pikirkan">
            Apa bedanya suasana adegan yang tertib dan yang tidak tertib? Bagaimana perasaanmu jika berada di sana?
          </Feedback>
        )}
      </section>

      <section className="card stack" aria-labelledby="pemantik">
        <SectionTitle id="pemantik" icon={<CircleHelp />} tone="orange">
          Pertanyaan Pemantik
        </SectionTitle>
        <p className="muted">Pikirkan dan diskusikan dengan teman. Kamu boleh menuliskan pendapatmu (tidak wajib).</p>
        <ol className="pemantik">
          {pemantikQuestions.map((question, i) => (
            <li key={question} className="pemantik__item">
              <label htmlFor={`pemantik-${i}`} className="pemantik__q">
                <NumberBadge n={i + 1} />
                <span>{question}</span>
              </label>
              <textarea
                id={`pemantik-${i}`}
                rows={2}
                maxLength={600}
                placeholder="Tulis pendapatmu di sini..."
                value={data.chapterOne.pemantikAnswers[i] ?? ""}
                onChange={(e) => dispatch({ type: "setPemantikAnswer", index: i, text: e.target.value })}
              />
            </li>
          ))}
        </ol>
        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={() => setModal("apa")}>
            <BookOpen aria-hidden="true" />
            Apa Itu Norma?
          </button>
          <button
            type="button"
            className="btn btn-cta"
            onClick={() => {
              playSfx("page");
              dispatch({ type: "viewDiscussion" });
              setModal("pembahasan");
            }}
          >
            <ListChecks aria-hidden="true" />
            Lihat Pembahasan
          </button>
          {data.chapterOne.discussionViewed && (
            <span className="done-tag">
              <CircleCheck aria-hidden="true" /> Pembahasan sudah dibuka
            </span>
          )}
        </div>
      </section>

      <section className="stack" aria-labelledby="konsep">
        <SectionTitle id="konsep" icon={<MessageCircleQuestion />}>
          Konsep Dasar Norma
        </SectionTitle>
        <ul className="concept-grid">
          {normConcepts.map((concept) => {
            const Icon = conceptIcons[concept.id];
            return (
              <li key={concept.id} className={`concept concept--${concept.tone}`}>
                <span className="concept__icon" aria-hidden="true">
                  <Icon />
                </span>
                <div>
                  <h3>{concept.title}</h3>
                  <p><GlossaryText text={concept.text} /></p>
                </div>
              </li>
            );
          })}
        </ul>
        <figure className="card infographic" aria-labelledby="infografis-cap">
          <figcaption id="infografis-cap" className="infographic__cap">
            Infografis: mengapa norma membuat hidup lebih baik
          </figcaption>
          <ol className="infographic__flow">
            {normFlow.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <PageNav
        nextLabel="Lanjut ke Bab 2"
        note={remaining.length ? `Agar Bab 1 tercatat selesai: ${remaining.join(" dan ")}.` : "Bab 1 selesai. Hebat!"}
      />

      <Modal open={modal === "apa"} onClose={() => setModal(null)} title="Apa Itu Norma?" eyebrow="Bab 1">
        <div className="stack">
          {whatIsNorm.map((p) => (
            <p key={p}><GlossaryText text={p} /></p>
          ))}
          <SpeakButton id="apa-norma" clips={whatIsNormClips()} />
        </div>
      </Modal>
      <Modal
        open={modal === "pembahasan"}
        onClose={() => setModal(null)}
        title="Pembahasan Pertanyaan Pemantik"
        eyebrow="Bab 1"
        tone="orange"
        size="lg"
      >
        <div className="stack">
          <p className="muted">Bandingkan pendapatmu dengan pembahasan berikut.</p>
          <ol className="discussion">
            {pemantikQuestions.map((q, i) => (
              <li key={q}>
                <p className="discussion__q">
                  {i + 1}. {q}
                </p>
                {data.chapterOne.pemantikAnswers[i]?.trim() && (
                  <p className="discussion__mine">
                    <span>Pendapatmu:</span> {data.chapterOne.pemantikAnswers[i]}
                  </p>
                )}
                <p><GlossaryText text={pemantikDiscussion[i]} /></p>
              </li>
            ))}
          </ol>
<SpeakButton id="pembahasan" clips={discussionClips()} />
        </div>
      </Modal>
    </div>
  );
}

function SceneCard({
  index,
  scene,
  value,
  onJudge,
}: {
  index: number;
  scene: (typeof phenomenonScenes)[number];
  value: SceneJudgement | undefined;
  onJudge: (value: SceneJudgement) => void;
}) {
  const correct = value !== undefined && value === scene.answer;
  return (
    <li className={`scene${value ? (correct ? " is-correct" : " is-retry") : ""}`}>
      <Art id={scene.art} listen />
      <div className="scene__body">
        <p className="scene__caption">
          <span className="scene__num">Adegan {index}</span> {scene.caption}
        </p>
        <div className="choice-row" role="group" aria-label={`Adegan ${index}: tertib atau tidak tertib?`}>
          {(["tertib", "tidak-tertib"] as const).map((option) => (
            <button
              key={option}
              type="button"
              className={`choice${value === option ? " is-selected" : ""}`}
              aria-pressed={value === option}
              onClick={() => onJudge(option)}
            >
              {option === "tertib" ? "Tertib" : "Tidak tertib"}
            </button>
          ))}
        </div>
        {value &&
          (correct ? (
            <Feedback kind="success" title="Tepat!">
              {scene.feedback}
            </Feedback>
          ) : (
            <Feedback kind="retry" title="Coba amati lagi, ya!">
              Perhatikan apa yang dilakukan orang-orang di gambar. Apakah ada yang dirugikan atau membahayakan?
            </Feedback>
          ))}
      </div>
    </li>
  );
}
