import { describe, expect, it } from "vitest";
import { createDefaultSession, loadSession, sanitizeSession, saveSession, STORAGE_KEY } from "./storage";
import { buildSummaryText } from "./summary";
import { memoryStorage } from "../test/utils";

describe("storage", () => {
  it("uses a namespaced, versioned key", () => {
    expect(STORAGE_KEY).toBe("normatif:v1:session");
  });

  it("returns a fresh session when nothing is stored", () => {
    const { data, status } = loadSession(memoryStorage());
    expect(status).toBe("empty");
    expect(data.profile).toBeNull();
  });

  it("round-trips a saved session (refresh)", () => {
    const storage = memoryStorage();
    const session = createDefaultSession();
    session.profile = { fullName: "Siti Aminah", className: "V A" };
    session.reflection.commitments[0] = "Antre dengan tertib";
    session.quiz.answers = { q1: "B" };
    expect(saveSession(storage, session)).toBe(true);

    const { data, status } = loadSession(storage);
    expect(status).toBe("ok");
    expect(data.profile).toEqual({ fullName: "Siti Aminah", className: "V A" });
    expect(data.reflection.commitments[0]).toBe("Antre dengan tertib");
    expect(data.quiz.answers).toEqual({ q1: "B" });
  });

  it("treats broken JSON as corrupt without throwing", () => {
    const { data, status } = loadSession(memoryStorage({ [STORAGE_KEY]: "{not json" }));
    expect(status).toBe("corrupt");
    expect(data.profile).toBeNull();
  });

  it("treats a non-object value as corrupt", () => {
    expect(loadSession(memoryStorage({ [STORAGE_KEY]: "42" })).status).toBe("corrupt");
    expect(loadSession(memoryStorage({ [STORAGE_KEY]: "null" })).status).toBe("corrupt");
  });

  it("reports unavailable storage and still returns a usable session", () => {
    const { data, status } = loadSession(null);
    expect(status).toBe("unavailable");
    expect(saveSession(null, data)).toBe(false);
  });

  it("handles storage that throws", () => {
    const throwing = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("quota");
      },
      removeItem: () => undefined,
    };
    expect(loadSession(throwing).status).toBe("unavailable");
    expect(saveSession(throwing, createDefaultSession())).toBe(false);
  });

  it("drops invalid fields and keeps valid ones", () => {
    const data = sanitizeSession({
      profile: { fullName: "  Budi ", className: "5B" },
      progress: { "bab-1": { visited: true, completed: "yes" }, unknown: { visited: true } },
      chapterTwo: { openedNorms: ["agama", "agama", "bukan"], detectiveChoices: { jujur: "kesusilaan", x: "zzz" } },
      quiz: { answers: { q1: "B", q2: "E", q3: 3 }, currentIndex: -4, submittedAt: 5, attempts: "2" },
      reflection: { answers: ["a", 2], commitments: "nope" },
    });
    expect(data.profile).toEqual({ fullName: "Budi", className: "5B" });
    expect(data.progress["bab-1"]).toEqual({ visited: true, completed: false });
    expect(data.chapterTwo.openedNorms).toEqual(["agama"]);
    expect(data.chapterTwo.detectiveChoices).toEqual({ jujur: "kesusilaan" });
    expect(data.quiz).toEqual({ answers: { q1: "B" }, currentIndex: 0, submittedAt: null, attempts: 0 });
    expect(data.reflection.answers).toEqual(["a", "", "", ""]);
    expect(data.reflection.commitments).toEqual(["", "", ""]);
  });

  it("rejects an incomplete profile", () => {
    expect(sanitizeSession({ profile: { fullName: "Budi", className: "  " } }).profile).toBeNull();
  });
});

describe("summary text", () => {
  it("uses the same score as the scoring function and includes the journal", () => {
    const s = createDefaultSession();
    s.profile = { fullName: "Siti", className: "V A" };
    s.quiz.answers = { q1: "B", q2: "B", q3: "C", q4: "A", q5: "A" };
    s.quiz.submittedAt = new Date().toISOString();
    s.reflection.commitments = ["Antre", "", "Jujur"];
    const text = buildSummaryText(s);
    expect(text).toContain("Jawaban benar    : 4 dari 5 soal");
    expect(text).toContain("Skor akhir       : 80");
    expect(text).toContain("Duta Norma Berpikir Kritis");
    expect(text).toContain("1. Antre");
    expect(text).toContain("2. (belum diisi)");
  });

  it("says the quiz is not submitted yet when appropriate", () => {
    expect(buildSummaryText(createDefaultSession())).toContain("Kuis belum dikirim.");
  });
});
