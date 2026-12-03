import { detectiveCases, norms } from "../data/norms";
import { phenomenonScenes } from "../data/chapterOne";
import { createDefaultSession } from "../lib/storage";
import type {
  NormId,
  ObserverRating,
  QuizOptionId,
  SceneJudgement,
  SectionId,
  SessionData,
  StudentProfile,
} from "../types";

export type SessionAction =
  | { type: "setProfile"; profile: StudentProfile }
  | { type: "visit"; section: SectionId }
  | { type: "setChapterThreeDone"; done: boolean }
  | { type: "judgeScene"; sceneId: string; value: SceneJudgement }
  | { type: "setPemantikAnswer"; index: number; text: string }
  | { type: "viewDiscussion" }
  | { type: "openNorm"; normId: NormId }
  | { type: "chooseDetective"; caseId: string; normId: NormId }
  | { type: "retryDetective"; caseId: string }
  | { type: "resetDetective" }
  | { type: "setStoryStep"; step: number }
  | { type: "openRole"; roleId: string }
  | { type: "rateObserver"; roleId: string; value: ObserverRating | null }
  | { type: "setObserverNote"; index: number; text: string }
  | { type: "answerQuiz"; questionId: string; optionId: QuizOptionId }
  | { type: "setQuizIndex"; index: number }
  | { type: "submitQuiz" }
  | { type: "resetQuiz" }
  | { type: "setReflectionAnswer"; index: number; text: string }
  | { type: "setCommitment"; index: number; text: string }
  | { type: "finishReflection" }
  | { type: "replace"; data: SessionData }
  | { type: "resetAll" };

export const isDetectiveCaseCorrect = (data: SessionData, caseId: string): boolean => {
  const item = detectiveCases.find((c) => c.id === caseId);
  return !!item && data.chapterTwo.detectiveChoices[caseId] === item.correctNormId;
};

/**
 * Completion is derived from what the student actually did, so it cannot drift
 * from the activity state. Only Bab 3 (a classroom activity) is marked by hand.
 */
export function deriveCompletion(data: SessionData): SessionData {
  const p = data.progress;
  const allScenesJudged = phenomenonScenes.every((s) => data.chapterOne.sceneJudgements[s.id] === s.answer);
  const allNormsOpened = norms.every((n) => data.chapterTwo.openedNorms.includes(n.id));
  const allCasesCorrect = detectiveCases.every((c) => isDetectiveCaseCorrect(data, c.id));

  const progress = {
    ...p,
    petunjuk: { ...p.petunjuk, completed: p.petunjuk.visited },
    orientasi: { ...p.orientasi, completed: p.orientasi.visited },
    "bab-1": { ...p["bab-1"], completed: data.chapterOne.discussionViewed && allScenesJudged },
    "bab-2": { ...p["bab-2"], completed: allNormsOpened && allCasesCorrect },
    "bab-4": { ...p["bab-4"], completed: data.quiz.submittedAt !== null },
    refleksi: { ...p.refleksi, completed: data.reflection.finishedAt !== null },
  };
  return { ...data, progress };
}

const setAt = (list: string[], index: number, text: string): string[] =>
  list.map((item, i) => (i === index ? text : item));

function reduce(state: SessionData, action: SessionAction): SessionData {
  switch (action.type) {
    case "setProfile":
      return { ...state, profile: action.profile };
    case "visit":
      if (state.progress[action.section].visited) return state;
      return {
        ...state,
        progress: { ...state.progress, [action.section]: { ...state.progress[action.section], visited: true } },
      };
    case "setChapterThreeDone":
      return {
        ...state,
        progress: { ...state.progress, "bab-3": { visited: true, completed: action.done } },
      };
    case "judgeScene":
      return {
        ...state,
        chapterOne: {
          ...state.chapterOne,
          sceneJudgements: { ...state.chapterOne.sceneJudgements, [action.sceneId]: action.value },
        },
      };
    case "setPemantikAnswer":
      return {
        ...state,
        chapterOne: {
          ...state.chapterOne,
          pemantikAnswers: setAt(state.chapterOne.pemantikAnswers, action.index, action.text),
        },
      };
    case "viewDiscussion":
      return { ...state, chapterOne: { ...state.chapterOne, discussionViewed: true } };
    case "openNorm":
      if (state.chapterTwo.openedNorms.includes(action.normId)) return state;
      return {
        ...state,
        chapterTwo: { ...state.chapterTwo, openedNorms: [...state.chapterTwo.openedNorms, action.normId] },
      };
    case "chooseDetective":
      return {
        ...state,
        chapterTwo: {
          ...state.chapterTwo,
          detectiveChoices: { ...state.chapterTwo.detectiveChoices, [action.caseId]: action.normId },
        },
      };
    case "retryDetective": {
      const choices = { ...state.chapterTwo.detectiveChoices };
      delete choices[action.caseId];
      return { ...state, chapterTwo: { ...state.chapterTwo, detectiveChoices: choices } };
    }
    case "resetDetective":
      return { ...state, chapterTwo: { ...state.chapterTwo, detectiveChoices: {} } };
    case "setStoryStep":
      return {
        ...state,
        chapterThree: { ...state.chapterThree, storyStep: Math.min(Math.max(action.step, 1), 4) },
      };
    case "openRole":
      if (state.chapterThree.openedRoles.includes(action.roleId)) return state;
      return {
        ...state,
        chapterThree: { ...state.chapterThree, openedRoles: [...state.chapterThree.openedRoles, action.roleId] },
      };
    case "rateObserver": {
      const ratings = { ...state.chapterThree.observerRatings };
      if (action.value) ratings[action.roleId] = action.value;
      else delete ratings[action.roleId];
      return { ...state, chapterThree: { ...state.chapterThree, observerRatings: ratings } };
    }
    case "setObserverNote":
      return {
        ...state,
        chapterThree: {
          ...state.chapterThree,
          observerNotes: setAt(state.chapterThree.observerNotes, action.index, action.text),
        },
      };
    case "answerQuiz":
      // Answers are locked once submitted; use resetQuiz ("Ulangi Kuis") to try again.
      if (state.quiz.submittedAt) return state;
      return {
        ...state,
        quiz: { ...state.quiz, answers: { ...state.quiz.answers, [action.questionId]: action.optionId } },
      };
    case "setQuizIndex":
      return { ...state, quiz: { ...state.quiz, currentIndex: Math.max(0, action.index) } };
    case "submitQuiz":
      if (state.quiz.submittedAt) return state;
      return {
        ...state,
        quiz: { ...state.quiz, submittedAt: new Date().toISOString(), attempts: state.quiz.attempts + 1 },
      };
    case "resetQuiz":
      // Resets only the quiz. Identity and reflection are kept.
      return {
        ...state,
        quiz: { answers: {}, currentIndex: 0, submittedAt: null, attempts: state.quiz.attempts },
      };
    case "setReflectionAnswer":
      return {
        ...state,
        reflection: { ...state.reflection, answers: setAt(state.reflection.answers, action.index, action.text) },
      };
    case "setCommitment":
      return {
        ...state,
        reflection: {
          ...state.reflection,
          commitments: setAt(state.reflection.commitments, action.index, action.text),
        },
      };
    case "finishReflection":
      return { ...state, reflection: { ...state.reflection, finishedAt: new Date().toISOString() } };
    case "replace":
      return action.data;
    case "resetAll":
      return createDefaultSession();
  }
}

export function sessionReducer(state: SessionData, action: SessionAction): SessionData {
  const next = reduce(state, action);
  if (next === state) return state;
  return deriveCompletion({ ...next, updatedAt: new Date().toISOString() });
}
