import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, ChartNoAxesColumn, Send } from "lucide-react";
import { quizIntro, quizQuestions } from "../../data/quiz";
import { criticalThinkingIndicators } from "../../data/curriculum";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { PageNav } from "../../components/PageNav";
import { ConfirmDialog } from "../../components/Modal";
import { Feedback, SpeakButton } from "../../components/ui";
import { Art } from "../../art/Art";
import { playSfx } from "../../audio/sfx";
import { scoreQuiz } from "../../lib/scoring";
import { questionClips } from "../../audio/clips";

export function QuizPage() {
  useDocumentTitle("Bab 4 — Kuis Evaluasi Berpikir Kritis");
  const { data, dispatch } = useSession();
  const navigate = useNavigate();
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  useEffect(() => dispatch({ type: "visit", section: "bab-4" }), [dispatch]);

  const total = quizQuestions.length;
  const index = Math.min(data.quiz.currentIndex, total - 1);
  const question = quizQuestions[index];
  const answers = data.quiz.answers;
  const answeredCount = quizQuestions.filter((q) => answers[q.id]).length;
  const unanswered = quizQuestions.map((q, i) => (answers[q.id] ? null : i + 1)).filter((n): n is number => n !== null);
  const submitted = data.quiz.submittedAt !== null;

  const goTo = (i: number) => dispatch({ type: "setQuizIndex", index: Math.min(Math.max(i, 0), total - 1) });

  const submit = () => {
    setConfirmSubmit(false);
    playSfx(scoreQuiz(quizQuestions, data.quiz.answers).passed ? "fanfare" : "chime");
    dispatch({ type: "submitQuiz" });
    navigate("/hasil");
  };

  return (
    <div className="page">
      <header className="quiz-hero">
        <div>
          <p className="quiz-hero__chip">Bab 4 · Kuis Evaluasi</p>
          <p className="quiz-hero__eyebrow">{quizIntro.title}</p>
          <h1 className="quiz-hero__title">
            Siap Menjadi <span>Duta Norma?</span>
          </h1>
          <p className="quiz-hero__instruction">
            <BookOpen aria-hidden="true" />
            {quizIntro.instruction}
          </p>
        </div>
        <Art id="quiz-kids" className="quiz-hero__img" decorative />
      </header>

      {submitted ? (
        <section className="card stack">
          <Feedback kind="info" title="Jawabanmu sudah dikirim">
            Lihat hasilnya di halaman Hasil Evaluasi. Jika ingin mencoba lagi, pilih “Ulangi Kuis” di sana.
          </Feedback>
          <div className="btn-row">
            <button type="button" className="btn btn-cta" onClick={() => navigate("/hasil")}>
              Lihat Hasil Evaluasi
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </section>
      ) : (
        <div className="quiz-layout">
          <section className="card quiz-card" aria-labelledby="soal-judul">
            <div className="quiz-card__head">
              <p className="quiz-card__label" id="soal-judul">
                Kartu Pertanyaan {index + 1}
                <span className="sr-only"> dari {total}</span>
              </p>
              <p className="quiz-card__count" aria-hidden="true">
                {index + 1}/{total}
              </p>
            </div>

            <fieldset className="quiz-question" key={question.id}>
              <legend className="quiz-question__prompt">
                {question.art && <Art id={question.art} listen />}
                <span>{question.prompt}</span>
              </legend>
              <SpeakButton
                id={`soal-${question.id}`}
                label="Bacakan Soal"
                clips={questionClips(question)}
              />
              <div className="quiz-options">
                {question.options.map((option) => {
                  const checked = answers[question.id] === option.id;
                  return (
                    <label key={option.id} className={`quiz-option${checked ? " is-selected" : ""}`}>
                      <input
                        type="radio"
                        name={`soal-${question.id}`}
                        value={option.id}
                        checked={checked}
                        onChange={() => {
                          playSfx("tap");
                          dispatch({ type: "answerQuiz", questionId: question.id, optionId: option.id });
                        }}
                      />
                      <span className="quiz-option__letter" aria-hidden="true">
                        {option.id}
                      </span>
                      <span className="quiz-option__text">
                        <span className="sr-only">{option.id}. </span>
                        {option.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="quiz-card__nav">
              <button type="button" className="btn btn-outline" onClick={() => goTo(index - 1)} disabled={index === 0}>
                <ArrowLeft aria-hidden="true" />
                Soal Sebelumnya
              </button>
              {index < total - 1 ? (
                <button type="button" className="btn btn-primary" onClick={() => goTo(index + 1)}>
                  Soal Berikutnya
                  <ArrowRight aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn btn-cta" onClick={() => setConfirmSubmit(true)}>
                  <Send aria-hidden="true" />
                  Kirim Jawaban
                </button>
              )}
            </div>
          </section>

          <aside className="card quiz-side" aria-label="Progres kuis">
            <div className="quiz-side__progress">
              <ChartNoAxesColumn aria-hidden="true" />
              <div>
                <p className="label">Progres Kuis</p>
                <p className="quiz-side__count">
                  {answeredCount} dari {total} soal dijawab
                </p>
              </div>
            </div>
            <ol className="quiz-dots">
              {quizQuestions.map((q, i) => (
                <li key={q.id}>
                  <button
                    type="button"
                    className={`quiz-dot${answers[q.id] ? " is-answered" : ""}${i === index ? " is-current" : ""}`}
                    onClick={() => goTo(i)}
                    aria-current={i === index ? "step" : undefined}
                    aria-label={`Soal ${i + 1}${answers[q.id] ? ", sudah dijawab" : ", belum dijawab"}`}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>
            <p className="small muted">Periksa kembali jawabanmu sebelum mengirim. Kamu bisa berpindah soal kapan saja.</p>
            <button type="button" className="btn btn-cta btn-block" onClick={() => setConfirmSubmit(true)}>
              <Send aria-hidden="true" />
              Kirim Jawaban
            </button>
            <div className="indicator-note">
              <p className="label">Kuis ini melatih kemampuan berpikir kritis:</p>
              <ul className="chip-row">
                {criticalThinkingIndicators.map((ind) => (
                  <li key={ind.id} className="chip">
                    {ind.label}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}

      <PageNav nextTo={submitted ? "/hasil" : undefined} nextLabel="Lihat Hasil" />

      <ConfirmDialog
        open={confirmSubmit}
        title={unanswered.length ? "Masih ada soal yang belum dijawab" : "Kirim jawaban sekarang?"}
        confirmLabel="Ya, kirim jawaban"
        cancelLabel="Periksa lagi"
        onCancel={() => setConfirmSubmit(false)}
        onConfirm={submit}
        message={
          unanswered.length ? (
            <>
              <p>
                Soal nomor <strong>{unanswered.join(", ")}</strong> belum dijawab. Soal yang belum dijawab tidak mendapat
                nilai.
              </p>
              <p>Kamu yakin ingin mengirim sekarang?</p>
            </>
          ) : (
            <p>Semua soal sudah dijawab. Setelah dikirim, jawaban tidak bisa diubah kecuali kamu memilih Ulangi Kuis.</p>
          )
        }
      />
    </div>
  );
}
