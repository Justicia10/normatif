import { product } from "../data/curriculum";
import { quizQuestions } from "../data/quiz";
import { reflectionClosing, reflectionQuestions } from "../data/reflection";
import { observerQuestions, roleCards } from "../data/roleplay";
import { feedbackForResult, scoreQuiz, statusLabel } from "../lib/scoring";
import { sectionIds, sectionLabels } from "../lib/sections";
import { formatDate } from "../lib/summary";
import { useSession } from "../state/SessionContext";

/**
 * Printable summary. Hidden on screen; the print stylesheet shows only this block.
 * Uses the same scoring function as the result page.
 */
export function PrintSummary() {
  const { data } = useSession();
  const result = scoreQuiz(quizQuestions, data.quiz.answers);
  const hasObserver =
    Object.keys(data.chapterThree.observerRatings).length > 0 ||
    data.chapterThree.observerNotes.some((note) => note.trim());

  return (
    <section className="print-summary" aria-hidden="true">
      <header>
        <h1>Ringkasan Belajar {product.name}</h1>
        <p>
          {product.longName} · {product.subject} · {product.grade}
        </p>
      </header>
      <table>
        <tbody>
          <tr>
            <th>Nama Lengkap</th>
            <td>{data.profile?.fullName ?? "-"}</td>
          </tr>
          <tr>
            <th>Kelas</th>
            <td>{data.profile?.className ?? "-"}</td>
          </tr>
          <tr>
            <th>Dicetak</th>
            <td>{formatDate(new Date().toISOString())}</td>
          </tr>
        </tbody>
      </table>

      <h2>Progres Belajar</h2>
      <ul>
        {sectionIds.map((id) => (
          <li key={id}>
            {sectionLabels[id]}:{" "}
            {data.progress[id].completed ? "Selesai" : data.progress[id].visited ? "Sudah dibuka" : "Belum dibuka"}
          </li>
        ))}
      </ul>

      <h2>Hasil Kuis Evaluasi Berpikir Kritis</h2>
      {data.quiz.submittedAt ? (
        <ul>
          <li>
            Jawaban benar: {result.correct} dari {result.total} soal
          </li>
          <li>Skor akhir: {result.score}</li>
          <li>Status pencapaian: {statusLabel(result)}</li>
          <li>Umpan balik: {feedbackForResult(result)}</li>
        </ul>
      ) : (
        <p>Kuis belum dikirim.</p>
      )}

      <h2>Jurnal Refleksi Diri</h2>
      <ol>
        {reflectionQuestions.map((q, i) => (
          <li key={q}>
            <strong>{q}</strong>
            <p>{data.reflection.answers[i]?.trim() || "(belum diisi)"}</p>
          </li>
        ))}
      </ol>

      <h2>Jurnal Komitmen Warga Taat Norma</h2>
      <p>Tiga janji aksi nyata saya:</p>
      <ol>
        {data.reflection.commitments.map((c, i) => (
          <li key={i}>{c.trim() || "(belum diisi)"}</li>
        ))}
      </ol>

      {hasObserver && (
        <>
          <h2>Lembar Pengamatan Role Playing</h2>
          <ul>
            {roleCards.map((role) => {
              const rating = data.chapterThree.observerRatings[role.id];
              return (
                <li key={role.id}>
                  Peran {role.number} ({role.title}):{" "}
                  {rating === "sesuai" ? "Sesuai norma" : rating === "belum-sesuai" ? "Belum sesuai norma" : "-"}
                </li>
              );
            })}
          </ul>
          <ol>
            {observerQuestions.slice(1).map((q, i) => (
              <li key={q}>
                <strong>{q}</strong>
                <p>{data.chapterThree.observerNotes[i + 1]?.trim() || "(belum diisi)"}</p>
              </li>
            ))}
          </ol>
        </>
      )}

      <p className="print-summary__closing">{reflectionClosing}</p>
    </section>
  );
}
