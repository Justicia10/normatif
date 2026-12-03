import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CircleCheck,
  CircleX,
  MessageSquareText,
  NotebookPen,
  RotateCcw,
  Star,
  Trophy,
} from "lucide-react";
import { PASSING_SCORE, quizQuestions } from "../../data/quiz";
import { useSession } from "../../state/SessionContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { feedbackForResult, scoreQuiz, statusLabel } from "../../lib/scoring";
import { PageNav } from "../../components/PageNav";
import { Feedback } from "../../components/ui";
import { Art } from "../../art/Art";

export function ResultPage() {
  useDocumentTitle("Hasil Evaluasi");
  const { data, dispatch } = useSession();
  const navigate = useNavigate();
  const [showReview, setShowReview] = useState(false);

  const retry = () => {
    dispatch({ type: "resetQuiz" });
    navigate("/bab-4");
  };

  if (!data.quiz.submittedAt) {
    return (
      <div className="page">
        <section className="card empty-state">
          <Trophy aria-hidden="true" />
          <h1>Hasil Evaluasi</h1>
          <p>Kamu belum mengirim jawaban kuis. Kerjakan dulu Uji Tantangan Duta Norma di Bab 4, ya!</p>
          <Link to="/bab-4" className="btn btn-cta">
            Kerjakan Kuis Bab 4
            <ArrowRight aria-hidden="true" />
          </Link>
        </section>
        <PageNav />
      </div>
    );
  }

  const result = scoreQuiz(quizQuestions, data.quiz.answers);

  return (
    <div className="page">
      {result.passed ? (
        <section className="result-hero result-hero--pass" aria-labelledby="hasil-judul">
          <Art id="celebrate" listen />
          <div>
            <p className="result-hero__big" id="hasil-judul">
              Selamat!
            </p>
            <h1 className="result-hero__title">
              Kamu Duta <span>Norma Berpikir Kritis!</span>
            </h1>
            <p className="result-hero__badge">
              <Award aria-hidden="true" /> Lencana Duta Norma Berpikir Kritis diraih
            </p>
            <p>Sekarang, ayo renungkan apa yang sudah kamu pelajari dan tulis janji aksi nyatamu.</p>
            <div className="btn-row">
              <Link to="/refleksi" className="btn btn-cta">
                <NotebookPen aria-hidden="true" />
                Isi Jurnal Refleksi
              </Link>
              <button type="button" className="btn btn-ghost" onClick={retry}>
                <RotateCcw aria-hidden="true" />
                Ulangi Kuis
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section className="result-hero result-hero--retry" aria-labelledby="hasil-judul">
          <BookOpenCheck className="result-hero__icon" aria-hidden="true" />
          <div>
            <h1 className="result-hero__title" id="hasil-judul">
              Terus Semangat, <span>Calon Duta Norma!</span>
            </h1>
            <p>
              Skormu belum mencapai {PASSING_SCORE}. Tidak apa-apa, belajar itu proses. Tinjau kembali Bab 2 atau Bab 3,
              lalu coba kuis sekali lagi.
            </p>
            <div className="btn-row">
              <Link to="/bab-2" className="btn btn-primary">
                <BookOpenCheck aria-hidden="true" />
                Tinjau Materi
              </Link>
              <button type="button" className="btn btn-cta" onClick={retry}>
                <RotateCcw aria-hidden="true" />
                Ulangi Kuis
              </button>
            </div>
            <p className="small">
              Ingin meninjau role playing? <Link to="/bab-3">Buka Bab 3</Link>. Jurnal refleksi tetap bisa kamu isi dari{" "}
              <Link to="/refleksi">halaman Refleksi</Link>.
            </p>
          </div>
        </section>
      )}

      <section className="card stack" aria-labelledby="ringkasan-hasil">
        <h2 id="ringkasan-hasil" className="section-title section-title--navy">
          <span className="section-title__icon" aria-hidden="true">
            <Trophy />
          </span>
          Hasil Evaluasi
        </h2>
        <dl className="result-table">
          <div>
            <dt>
              <CircleCheck aria-hidden="true" /> Jawaban benar
            </dt>
            <dd>
              {result.correct} dari {result.total} soal
            </dd>
          </div>
          <div>
            <dt>
              <Star aria-hidden="true" /> Skor akhir
            </dt>
            <dd className="result-table__score">{result.score}</dd>
          </div>
          <div>
            <dt>
              <MessageSquareText aria-hidden="true" /> Umpan balik
            </dt>
            <dd>{feedbackForResult(result)}</dd>
          </div>
          <div>
            <dt>
              <Award aria-hidden="true" /> Status pencapaian
            </dt>
            <dd>
              <span className={`status-pill ${result.passed ? "status-pill--done" : "status-pill--open"}`}>
                {statusLabel(result)}
              </span>
            </dd>
          </div>
        </dl>
        {result.answered < result.total && (
          <Feedback kind="info" title="Ada soal yang belum dijawab">
            {result.total - result.answered} soal tidak dijawab dan tidak mendapat nilai.
          </Feedback>
        )}
        <p className="small muted">
          Skor = jumlah jawaban benar ÷ jumlah soal × 100. Batas pencapaian: skor {PASSING_SCORE} atau lebih.
        </p>
        <div>
          <button
            type="button"
            className="btn btn-soft"
            aria-expanded={showReview}
            aria-controls="pembahasan-kuis"
            onClick={() => setShowReview((v) => !v)}
          >
            <BookOpenCheck aria-hidden="true" />
            {showReview ? "Tutup Pembahasan" : "Lihat Pembahasan"}
          </button>
        </div>
        {showReview && (
          <ol className="review" id="pembahasan-kuis">
            {quizQuestions.map((q, i) => {
              const item = result.perQuestion[i];
              const chosen = q.options.find((o) => o.id === item.chosen);
              const right = q.options.find((o) => o.id === q.correctOptionId);
              return (
                <li key={q.id} className={`review__item ${item.correct ? "is-correct" : "is-retry"}`}>
                  <p className="review__q">
                    <span className="review__mark">
                      {item.correct ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                      {item.correct ? "Tepat" : item.chosen ? "Belum tepat" : "Tidak dijawab"}
                    </span>
                    {i + 1}. {q.prompt}
                  </p>
                  <p>
                    <strong>Jawabanmu:</strong> {chosen ? `${chosen.id}. ${chosen.text}` : "—"}
                  </p>
                  {!item.correct && right && (
                    <p>
                      <strong>Jawaban tepat:</strong> {right.id}. {right.text}
                    </p>
                  )}
                  <p className="review__exp">{q.explanation}</p>
                </li>
              );
            })}
          </ol>
        )}
      </section>

      <PageNav nextLabel="Lanjut ke Refleksi" />
    </div>
  );
}
