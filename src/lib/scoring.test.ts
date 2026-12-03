import { describe, expect, it } from "vitest";
import { quizQuestions, PASSING_SCORE } from "../data/quiz";
import { feedbackForResult, scoreQuiz } from "./scoring";
import type { QuizOptionId, QuizQuestion } from "../types";

const key = Object.fromEntries(quizQuestions.map((q) => [q.id, q.correctOptionId])) as Record<string, QuizOptionId>;

describe("question bank (source PDF)", () => {
  it("has the five source questions with the documented keys", () => {
    expect(quizQuestions).toHaveLength(5);
    expect(quizQuestions.map((q) => q.correctOptionId)).toEqual(["B", "B", "C", "A", "D"]);
  });

  it("every question has options A–D and a key among them", () => {
    for (const q of quizQuestions) {
      expect(q.options.map((o) => o.id)).toEqual(["A", "B", "C", "D"]);
      expect(q.options.some((o) => o.id === q.correctOptionId)).toBe(true);
    }
  });

  it("keeps indicator tags empty until a teacher validates them", () => {
    expect(quizQuestions.every((q) => (q.indicatorTags ?? []).length === 0)).toBe(true);
  });

  it("passing score is 75", () => {
    expect(PASSING_SCORE).toBe(75);
  });
});

describe("scoreQuiz", () => {
  it("all correct → 100 and passed", () => {
    expect(scoreQuiz(quizQuestions, key)).toMatchObject({ total: 5, correct: 5, answered: 5, score: 100, passed: true });
  });

  it("four correct of five → 80 and passed", () => {
    expect(scoreQuiz(quizQuestions, { ...key, q5: "A" })).toMatchObject({ correct: 4, score: 80, passed: true });
  });

  it("three correct of five → 60 and not passed", () => {
    expect(scoreQuiz(quizQuestions, { ...key, q4: "B", q5: "A" })).toMatchObject({ correct: 3, score: 60, passed: false });
  });

  it("unanswered questions are never counted as correct", () => {
    const r = scoreQuiz(quizQuestions, { q1: "B" });
    expect(r).toMatchObject({ correct: 1, answered: 1, score: 20, passed: false });
    expect(r.perQuestion[1]).toEqual({ questionId: "q2", chosen: null, correct: false });
    expect(scoreQuiz(quizQuestions, {})).toMatchObject({ correct: 0, score: 0, passed: false });
  });

  it("exactly 75 passes; 74.5 does not pass even though it rounds to 75", () => {
    const make = (n: number): QuizQuestion[] =>
      Array.from({ length: n }, (_, i) => ({
        id: `x${i}`,
        prompt: "?",
        options: [
          { id: "A", text: "a" },
          { id: "B", text: "b" },
        ],
        correctOptionId: "A",
        explanation: "",
      }));
    const four = make(4);
    const threeOfFour = Object.fromEntries(four.slice(0, 3).map((q) => [q.id, "A" as const]));
    expect(scoreQuiz(four, threeOfFour)).toMatchObject({ score: 75, passed: true });

    const twoHundred = make(200);
    const answers = Object.fromEntries(twoHundred.slice(0, 149).map((q) => [q.id, "A" as const]));
    expect(scoreQuiz(twoHundred, answers)).toMatchObject({ score: 75, passed: false });
  });

  it("an empty bank never passes", () => {
    expect(scoreQuiz([], {})).toMatchObject({ total: 0, score: 0, passed: false });
  });

  it("feedback matches the result band", () => {
    expect(feedbackForResult(scoreQuiz(quizQuestions, key))).toMatch(/Luar biasa/);
    expect(feedbackForResult(scoreQuiz(quizQuestions, { ...key, q5: "A" }))).toMatch(/Hebat/);
    expect(feedbackForResult(scoreQuiz(quizQuestions, {}))).toMatch(/tinjau kembali Bab 2 atau Bab 3/);
  });
});
