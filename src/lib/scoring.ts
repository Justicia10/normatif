import { PASSING_SCORE } from "../data/quiz";
import type { QuizOptionId, QuizQuestion, QuizResult } from "../types";

/**
 * The single scoring function for the quiz. Every view (progress, result page,
 * downloadable summary) must use this so the numbers never disagree.
 *
 * - score = (correct / total) × 100, rounded for display;
 * - pass/fail compares the unrounded percentage with PASSING_SCORE (≥ 75),
 *   so rounding can never turn 74.5 into a pass;
 * - unanswered questions are never counted as correct.
 */
export function scoreQuiz(
  questions: QuizQuestion[],
  answers: Record<string, QuizOptionId | undefined>,
  passingScore: number = PASSING_SCORE,
): QuizResult {
  const perQuestion = questions.map((question) => {
    const chosen = answers[question.id] ?? null;
    return {
      questionId: question.id,
      chosen,
      correct: chosen !== null && chosen === question.correctOptionId,
    };
  });

  const total = questions.length;
  const correct = perQuestion.filter((item) => item.correct).length;
  const answered = perQuestion.filter((item) => item.chosen !== null).length;
  const rawPercentage = total === 0 ? 0 : (correct / total) * 100;

  return {
    total,
    answered,
    correct,
    score: Math.round(rawPercentage),
    passed: total > 0 && rawPercentage >= passingScore,
    perQuestion,
  };
}

/** Short, encouraging feedback that matches the score band. */
export function feedbackForResult(result: QuizResult): string {
  if (result.total > 0 && result.correct === result.total) {
    return "Luar biasa! Semua jawabanmu tepat. Kamu sudah memahami norma dengan sangat baik.";
  }
  if (result.passed) {
    return "Hebat! Kamu sudah memahami sebagian besar materi. Lihat pembahasan soal yang belum tepat agar pemahamanmu makin kuat.";
  }
  return "Kamu sudah berusaha dengan baik! Yuk, tinjau kembali Bab 2 atau Bab 3, lalu coba kuis sekali lagi. Belajar itu proses, dan kamu pasti bisa.";
}

export function statusLabel(result: QuizResult): string {
  return result.passed ? "Duta Norma Berpikir Kritis" : "Ayo tinjau materi dan coba lagi";
}
