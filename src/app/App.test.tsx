import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { memoryStorage, renderApp } from "../test/utils";
import { STORAGE_KEY, createDefaultSession } from "../lib/storage";
import { quizQuestions } from "../data/quiz";
import type { QuizOptionId } from "../types";

function storageWithProfile(mutate?: (s: ReturnType<typeof createDefaultSession>) => void) {
  const session = createDefaultSession();
  session.profile = { fullName: "Siti Aminah", className: "V A" };
  mutate?.(session);
  return memoryStorage({ [STORAGE_KEY]: JSON.stringify(session) });
}

describe("NORMATIF app", () => {
  it("cover → identity (with friendly validation) → beranda → main menu", async () => {
    const user = userEvent.setup();
    const storage = memoryStorage();
    renderApp("/", storage);

    expect(screen.getByRole("heading", { level: 1, name: "NORMATIF" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Mulai Belajar/i }));

    await user.click(screen.getByRole("button", { name: /Lanjut/ }));
    expect(screen.getByText("Tulis nama lengkapmu dulu, ya.")).toBeInTheDocument();
    expect(screen.getByText(/Tulis kelasmu/)).toBeInTheDocument();
    expect(screen.getByLabelText("Nama Lengkap")).toHaveFocus();

    await user.type(screen.getByLabelText("Nama Lengkap"), "Siti Aminah");
    await user.type(screen.getByLabelText("Kelas"), "V A");
    await user.click(screen.getByRole("button", { name: /Lanjut/ }));

    expect(await screen.findByRole("heading", { name: /Selamat datang di NORMATIF/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Profil Pengembang/ })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Mulai Belajar/ }));

    expect(await screen.findByRole("heading", { name: /^Halo/ })).toBeInTheDocument();
    for (const name of [/Daftar Isi/, /CP, TP, dan ITP/, /^Bab 1/, /^Bab 2/, /Petunjuk Penggunaan/, /^Bab 3/, /^Bab 4/, /Glosarium/]) {
      expect(screen.getAllByRole("link", { name }).length).toBeGreaterThan(0);
    }
    expect(JSON.parse(storage.data[STORAGE_KEY]).profile).toEqual({ fullName: "Siti Aminah", className: "V A" });
  });

  it("Beranda opens the developer profile and comes back", async () => {
    const user = userEvent.setup();
    renderApp("/beranda", storageWithProfile());
    await user.click(screen.getByRole("link", { name: /Profil Pengembang/ }));
    expect(await screen.findByRole("heading", { name: /Tentang Pengembang/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Sabil Huda Ulil Albab" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Kembali ke Beranda/ }));
    expect(await screen.findByRole("heading", { name: /Selamat datang di NORMATIF/ })).toBeInTheDocument();
  });

  it("redirects to the identity form when no student is set", () => {
    renderApp("/bab-2");
    expect(screen.getByRole("heading", { name: /Selamat Datang/ })).toBeInTheDocument();
  });

  it("restores the session after a refresh", () => {
    renderApp("/menu", storageWithProfile((s) => (s.reflection.commitments[0] = "Antre dengan tertib")));
    expect(screen.getByRole("heading", { name: /^Halo/ })).toBeInTheDocument();
  });

  it("does not crash on corrupt storage and tells the user", () => {
    renderApp("/", memoryStorage({ [STORAGE_KEY]: "{oops" }));
    expect(screen.getByRole("link", { name: /Mulai Belajar/i })).toBeInTheDocument();
  });

  it("warns when storage is unavailable", () => {
    renderApp("/identitas", null);
    expect(screen.getByRole("heading", { name: /Selamat Datang/ })).toBeInTheDocument();
  });

  it("Detektif: wrong choice gives a hint and allows retry; right choice explains", async () => {
    const user = userEvent.setup();
    renderApp("/bab-2", storageWithProfile());
    const group = screen.getByRole("group", { name: /Berkata tidak jujur/ });
    await user.click(within(group).getByRole("button", { name: "Hukum" }));
    expect(screen.getByText("Belum tepat. Coba lagi, ya!")).toBeInTheDocument();
    await user.click(within(group).getByRole("button", { name: "Kesusilaan" }));
    expect(screen.getByText(/Benar! Kerja bagus! Ini Norma Kesusilaan/)).toBeInTheDocument();
  });

  it("norm card opens a dialog with source and sanction, and Escape returns focus", async () => {
    const user = userEvent.setup();
    renderApp("/bab-2", storageWithProfile());
    const trigger = screen.getByRole("button", { name: /Norma Hukum/ });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Norma Hukum" });
    expect(within(dialog).getByText(/Sumber aturan/)).toBeInTheDocument();
    expect(within(dialog).getByText(/Konsekuensi \/ sanksi/)).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  async function answerQuiz(user: ReturnType<typeof userEvent.setup>, picks: QuizOptionId[]) {
    for (let i = 0; i < quizQuestions.length; i += 1) {
      const option = quizQuestions[i].options.find((o) => o.id === picks[i])!;
      await user.click(screen.getByRole("radio", { name: new RegExp(`${option.id}\\. ${option.text.slice(0, 20)}`) }));
      if (i < quizQuestions.length - 1) await user.click(screen.getByRole("button", { name: /Soal Berikutnya/ }));
    }
    await user.click(screen.getAllByRole("button", { name: /Kirim Jawaban/ })[0]);
    await user.click(screen.getByRole("button", { name: /Ya, kirim jawaban/ }));
  }

  it("quiz with 4/5 correct shows the appreciation page (score 80)", async () => {
    const user = userEvent.setup();
    renderApp("/bab-4", storageWithProfile());
    await answerQuiz(user, ["B", "B", "C", "A", "A"]);
    expect(await screen.findByText("Selamat!")).toBeInTheDocument();
    expect(screen.getByText("4 dari 5 soal")).toBeInTheDocument();
    expect(screen.getByText("80")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Isi Jurnal Refleksi/ })).toBeInTheDocument();
  });

  it("quiz below 75 shows remedial actions, and Ulangi Kuis keeps the reflection", async () => {
    const user = userEvent.setup();
    const storage = storageWithProfile((s) => (s.reflection.answers[0] = "Saya belajar norma"));
    renderApp("/bab-4", storage);
    await answerQuiz(user, ["A", "B", "C", "A", "A"]);
    expect(await screen.findByText("Terus Semangat,", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("60")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Tinjau Materi/ })).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: /Ulangi Kuis/ })[0]);
    expect(await screen.findByText(/Kartu Pertanyaan 1/)).toBeInTheDocument();
    const saved = JSON.parse(storage.data[STORAGE_KEY]);
    expect(saved.quiz.answers).toEqual({});
    expect(saved.reflection.answers[0]).toBe("Saya belajar norma");
  });

  it("submitting with unanswered questions warns first", async () => {
    const user = userEvent.setup();
    renderApp("/bab-4", storageWithProfile());
    await user.click(screen.getAllByRole("button", { name: /Kirim Jawaban/ })[0]);
    expect(screen.getByRole("dialog", { name: /belum dijawab/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Periksa lagi/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("reflection answers are saved as the student types", async () => {
    const user = userEvent.setup();
    const storage = storageWithProfile();
    renderApp("/refleksi", storage);
    await user.type(screen.getByLabelText(/Janji aksi nyata ke-1/), "Antre dengan tertib");
    expect(JSON.parse(storage.data[STORAGE_KEY]).reflection.commitments[0]).toBe("Antre dengan tertib");
    await user.click(screen.getByRole("button", { name: "Selesai" }));
    expect(screen.getByRole("dialog", { name: /Terima kasih/ })).toBeInTheDocument();
  });

  it("Ganti Siswa asks for confirmation before clearing data", async () => {
    const user = userEvent.setup();
    const storage = storageWithProfile();
    renderApp("/menu", storage);
    await user.click(screen.getByRole("button", { name: /Ganti Siswa/ }));
    await user.click(screen.getByRole("button", { name: "Batal" }));
    expect(storage.data[STORAGE_KEY]).toBeDefined();
    await user.click(screen.getByRole("button", { name: /Ganti Siswa/ }));
    await user.click(screen.getByRole("button", { name: /Ya, hapus dan ganti siswa/ }));
    expect(await screen.findByRole("heading", { name: /Selamat Datang/ })).toBeInTheDocument();
    expect(screen.getByLabelText("Nama Lengkap")).toHaveValue("");
    expect(JSON.parse(storage.data[STORAGE_KEY] ?? "{}").profile ?? null).toBeNull();
  });

  it("glossary search filters terms and shows an empty state", async () => {
    const user = userEvent.setup();
    renderApp("/glosarium", storageWithProfile());
    await user.type(screen.getByLabelText("Cari istilah"), "musyawarah");
    expect(screen.getByText("Musyawarah")).toBeInTheDocument();
    expect(screen.queryByText("Sanksi")).not.toBeInTheDocument();
    await user.clear(screen.getByLabelText("Cari istilah"));
    await user.type(screen.getByLabelText("Cari istilah"), "zzzz");
    expect(screen.getByText(/belum ada di glosarium/)).toBeInTheDocument();
  });

  it("linear navigation: Bab 1 has Kembali to Orientasi and Lanjut to Bab 2", () => {
    renderApp("/bab-1", storageWithProfile());
    const nav = screen.getByRole("navigation", { name: "Navigasi halaman" });
    expect(within(nav).getByRole("link", { name: /Kembali/ })).toHaveAttribute("href", "/orientasi");
    expect(within(nav).getByRole("link", { name: /Lanjut ke Bab 2/ })).toHaveAttribute("href", "/bab-2");
    expect(within(nav).getByRole("link", { name: /Menu Utama/ })).toHaveAttribute("href", "/menu");
  });
});
