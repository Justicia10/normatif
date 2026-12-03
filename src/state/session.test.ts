import { describe, expect, it } from "vitest";
import { sessionReducer } from "./session";
import { createDefaultSession } from "../lib/storage";
import { detectiveCases, norms } from "../data/norms";
import { phenomenonScenes } from "../data/chapterOne";

const start = () =>
  sessionReducer(createDefaultSession(), { type: "setProfile", profile: { fullName: "Budi", className: "V A" } });

describe("sessionReducer", () => {
  it("Ulangi Kuis resets only the quiz, keeping identity and reflection", () => {
    let s = start();
    s = sessionReducer(s, { type: "setReflectionAnswer", index: 0, text: "Norma itu penting" });
    s = sessionReducer(s, { type: "setCommitment", index: 1, text: "Tidak menyerobot antrean" });
    s = sessionReducer(s, { type: "answerQuiz", questionId: "q1", optionId: "B" });
    s = sessionReducer(s, { type: "setQuizIndex", index: 3 });
    s = sessionReducer(s, { type: "submitQuiz" });
    expect(s.progress["bab-4"].completed).toBe(true);

    s = sessionReducer(s, { type: "resetQuiz" });
    expect(s.quiz.answers).toEqual({});
    expect(s.quiz.submittedAt).toBeNull();
    expect(s.quiz.currentIndex).toBe(0);
    expect(s.quiz.attempts).toBe(1);
    expect(s.progress["bab-4"].completed).toBe(false);
    expect(s.profile).toEqual({ fullName: "Budi", className: "V A" });
    expect(s.reflection.answers[0]).toBe("Norma itu penting");
    expect(s.reflection.commitments[1]).toBe("Tidak menyerobot antrean");
  });

  it("locks answers after submission", () => {
    let s = sessionReducer(start(), { type: "answerQuiz", questionId: "q1", optionId: "A" });
    s = sessionReducer(s, { type: "submitQuiz" });
    s = sessionReducer(s, { type: "answerQuiz", questionId: "q1", optionId: "B" });
    expect(s.quiz.answers.q1).toBe("A");
  });

  it("the last selection is final (score from final answers, not clicks)", () => {
    let s = start();
    for (const opt of ["A", "C", "D", "B"] as const) {
      s = sessionReducer(s, { type: "answerQuiz", questionId: "q1", optionId: opt });
    }
    expect(s.quiz.answers).toEqual({ q1: "B" });
  });

  it("Bab 2 completes only after all cards are opened and all cases are correct", () => {
    let s = start();
    for (const n of norms) s = sessionReducer(s, { type: "openNorm", normId: n.id });
    expect(s.progress["bab-2"].completed).toBe(false);
    for (const c of detectiveCases) s = sessionReducer(s, { type: "chooseDetective", caseId: c.id, normId: "hukum" });
    expect(s.progress["bab-2"].completed).toBe(false);
    for (const c of detectiveCases) {
      s = sessionReducer(s, { type: "chooseDetective", caseId: c.id, normId: c.correctNormId });
    }
    expect(s.progress["bab-2"].completed).toBe(true);
    s = sessionReducer(s, { type: "resetDetective" });
    expect(s.progress["bab-2"].completed).toBe(false);
  });

  it("Bab 1 completes after correct scene judgements and opening the discussion", () => {
    let s = sessionReducer(start(), { type: "viewDiscussion" });
    for (const scene of phenomenonScenes) s = sessionReducer(s, { type: "judgeScene", sceneId: scene.id, value: "tertib" });
    expect(s.progress["bab-1"].completed).toBe(false);
    for (const scene of phenomenonScenes) {
      s = sessionReducer(s, { type: "judgeScene", sceneId: scene.id, value: scene.answer });
    }
    expect(s.progress["bab-1"].completed).toBe(true);
  });

  it("resetAll clears everything", () => {
    let s = sessionReducer(start(), { type: "setCommitment", index: 0, text: "x" });
    s = sessionReducer(s, { type: "resetAll" });
    expect(s.profile).toBeNull();
    expect(s.reflection.commitments).toEqual(["", "", ""]);
  });
});
