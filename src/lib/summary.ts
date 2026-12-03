import { product } from "../data/curriculum";
import { quizQuestions } from "../data/quiz";
import { COMMITMENT_COUNT, reflectionClosing, reflectionQuestions } from "../data/reflection";
import { observerQuestions, roleCards } from "../data/roleplay";
import { feedbackForResult, scoreQuiz, statusLabel } from "./scoring";
import { sectionIds, sectionLabels } from "./sections";
import type { SessionData } from "../types";

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return "-";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
}

const orDash = (text: string) => (text.trim() ? text.trim() : "(belum diisi)");

/** Plain-text summary used by the "Unduh" action. Uses the shared scoring function. */
export function buildSummaryText(data: SessionData, now: Date = new Date()): string {
  const lines: string[] = [];
  const result = scoreQuiz(quizQuestions, data.quiz.answers);

  lines.push(`RINGKASAN BELAJAR ${product.name} — ${product.longName}`);
  lines.push(`${product.subject} · ${product.grade}`);
  lines.push(`Dibuat: ${formatDate(now.toISOString())}`);
  lines.push("");
  lines.push(`Nama  : ${data.profile?.fullName ?? "-"}`);
  lines.push(`Kelas : ${data.profile?.className ?? "-"}`);
  lines.push("");
  lines.push("PROGRES BELAJAR");
  for (const id of sectionIds) {
    const p = data.progress[id];
    lines.push(`- ${sectionLabels[id]}: ${p.completed ? "Selesai" : p.visited ? "Sudah dibuka" : "Belum dibuka"}`);
  }
  lines.push("");
  lines.push("HASIL KUIS EVALUASI BERPIKIR KRITIS");
  if (data.quiz.submittedAt) {
    lines.push(`Jawaban benar    : ${result.correct} dari ${result.total} soal`);
    lines.push(`Skor akhir       : ${result.score}`);
    lines.push(`Status pencapaian: ${statusLabel(result)}`);
    lines.push(`Umpan balik      : ${feedbackForResult(result)}`);
    lines.push(`Dikirim          : ${formatDate(data.quiz.submittedAt)}`);
  } else {
    lines.push("Kuis belum dikirim.");
  }
  lines.push("");
  lines.push("JURNAL REFLEKSI DIRI");
  reflectionQuestions.forEach((question, i) => {
    lines.push(`${i + 1}. ${question}`);
    lines.push(`   ${orDash(data.reflection.answers[i] ?? "")}`);
  });
  lines.push("");
  lines.push("JURNAL KOMITMEN WARGA TAAT NORMA — Tiga janji aksi nyata saya:");
  for (let i = 0; i < COMMITMENT_COUNT; i += 1) {
    lines.push(`${i + 1}. ${orDash(data.reflection.commitments[i] ?? "")}`);
  }
  const hasObserver =
    Object.keys(data.chapterThree.observerRatings).length > 0 ||
    data.chapterThree.observerNotes.some((note) => note.trim());
  if (hasObserver) {
    lines.push("");
    lines.push("LEMBAR PENGAMATAN ROLE PLAYING");
    for (const role of roleCards) {
      const rating = data.chapterThree.observerRatings[role.id];
      lines.push(`- Peran ${role.number} (${role.title}): ${rating === "sesuai" ? "Sesuai norma" : rating === "belum-sesuai" ? "Belum sesuai norma" : "-"}`);
    }
    // The first observer question is answered by the per-role ratings above.
    observerQuestions.slice(1).forEach((question, i) => {
      lines.push(`${question}`);
      lines.push(`   ${orDash(data.chapterThree.observerNotes[i + 1] ?? "")}`);
    });
  }
  lines.push("");
  lines.push(reflectionClosing);
  return lines.join("\n");
}

export function summaryFileName(data: SessionData): string {
  const name = (data.profile?.fullName ?? "siswa")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `ringkasan-normatif-${name || "siswa"}.txt`;
}

/** Triggers a client-side download. Returns false if the browser blocked it. */
export function downloadText(fileName: string, text: string): boolean {
  try {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}
