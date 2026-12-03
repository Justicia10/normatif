import { COMMITMENT_COUNT, reflectionQuestions } from "../data/reflection";
import { observerQuestions } from "../data/roleplay";
import { pemantikQuestions } from "../data/chapterOne";
import { sectionIds } from "./sections";
import type {
  NormId,
  ObserverRating,
  QuizOptionId,
  SceneJudgement,
  SectionId,
  SectionProgress,
  SessionData,
} from "../types";

/** Namespaced, versioned key. Bump the version when the shape changes incompatibly. */
export const STORAGE_KEY = "normatif:v1:session";

export type LoadStatus = "ok" | "empty" | "corrupt" | "unavailable";

export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const NORM_IDS: NormId[] = ["agama", "kesusilaan", "kesopanan", "hukum"];
const OPTION_IDS: QuizOptionId[] = ["A", "B", "C", "D"];

export function createDefaultSession(): SessionData {
  const progress = Object.fromEntries(
    sectionIds.map((id) => [id, { visited: false, completed: false }]),
  ) as Record<SectionId, SectionProgress>;

  return {
    profile: null,
    progress,
    chapterOne: {
      sceneJudgements: {},
      pemantikAnswers: pemantikQuestions.map(() => ""),
      discussionViewed: false,
    },
    chapterTwo: { openedNorms: [], detectiveChoices: {} },
    chapterThree: {
      storyStep: 1,
      openedRoles: [],
      observerRatings: {},
      observerNotes: observerQuestions.map(() => ""),
    },
    quiz: { answers: {}, currentIndex: 0, submittedAt: null, attempts: 0 },
    reflection: {
      answers: reflectionQuestions.map(() => ""),
      commitments: Array.from({ length: COMMITMENT_COUNT }, () => ""),
      finishedAt: null,
    },
    updatedAt: new Date().toISOString(),
  };
}

/* ---------- small validators: keep what is valid, drop what is not ---------- */

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const str = (value: unknown, max = 2000): string =>
  typeof value === "string" ? value.slice(0, max) : "";

const strList = (value: unknown, length: number): string[] => {
  const list = Array.isArray(value) ? value : [];
  return Array.from({ length }, (_, i) => str(list[i]));
};

function pickEnumRecord<T extends string>(value: unknown, allowed: readonly T[]): Record<string, T> {
  if (!isRecord(value)) return {};
  const out: Record<string, T> = {};
  for (const [key, item] of Object.entries(value)) {
    if (typeof item === "string" && (allowed as readonly string[]).includes(item)) out[key] = item as T;
  }
  return out;
}

function pickEnumList<T extends string>(value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is T => typeof item === "string" && (allowed as readonly string[]).includes(item))),
  );
}

/**
 * Turns anything read from storage into a valid SessionData.
 * Throws only when the top-level value is not an object (treated as corrupt).
 */
export function sanitizeSession(raw: unknown): SessionData {
  if (!isRecord(raw)) throw new Error("Session is not an object");
  const base = createDefaultSession();

  const profileRaw = raw.profile;
  const profile =
    isRecord(profileRaw) && str(profileRaw.fullName).trim() && str(profileRaw.className).trim()
      ? { fullName: str(profileRaw.fullName, 80).trim(), className: str(profileRaw.className, 30).trim() }
      : null;

  const progress = { ...base.progress };
  if (isRecord(raw.progress)) {
    for (const id of sectionIds) {
      const item = raw.progress[id];
      if (isRecord(item)) {
        progress[id] = { visited: item.visited === true, completed: item.completed === true };
      }
    }
  }

  const c1 = isRecord(raw.chapterOne) ? raw.chapterOne : {};
  const c2 = isRecord(raw.chapterTwo) ? raw.chapterTwo : {};
  const c3 = isRecord(raw.chapterThree) ? raw.chapterThree : {};
  const quiz = isRecord(raw.quiz) ? raw.quiz : {};
  const reflection = isRecord(raw.reflection) ? raw.reflection : {};

  const storyStep = typeof c3.storyStep === "number" ? Math.min(Math.max(Math.round(c3.storyStep), 1), 4) : 1;
  const currentIndex =
    typeof quiz.currentIndex === "number" && quiz.currentIndex >= 0 ? Math.floor(quiz.currentIndex) : 0;

  return {
    profile,
    progress,
    chapterOne: {
      sceneJudgements: pickEnumRecord<SceneJudgement>(c1.sceneJudgements, ["tertib", "tidak-tertib"]),
      pemantikAnswers: strList(c1.pemantikAnswers, pemantikQuestions.length),
      discussionViewed: c1.discussionViewed === true,
    },
    chapterTwo: {
      openedNorms: pickEnumList<NormId>(c2.openedNorms, NORM_IDS),
      detectiveChoices: pickEnumRecord<NormId>(c2.detectiveChoices, NORM_IDS),
    },
    chapterThree: {
      storyStep,
      openedRoles: Array.isArray(c3.openedRoles)
        ? Array.from(new Set(c3.openedRoles.filter((r): r is string => typeof r === "string")))
        : [],
      observerRatings: pickEnumRecord<ObserverRating>(c3.observerRatings, ["sesuai", "belum-sesuai"]),
      observerNotes: strList(c3.observerNotes, observerQuestions.length),
    },
    quiz: {
      answers: pickEnumRecord<QuizOptionId>(quiz.answers, OPTION_IDS),
      currentIndex,
      submittedAt: typeof quiz.submittedAt === "string" ? quiz.submittedAt : null,
      attempts: typeof quiz.attempts === "number" && quiz.attempts >= 0 ? Math.floor(quiz.attempts) : 0,
    },
    reflection: {
      answers: strList(reflection.answers, reflectionQuestions.length),
      commitments: strList(reflection.commitments, COMMITMENT_COUNT),
      finishedAt: typeof reflection.finishedAt === "string" ? reflection.finishedAt : null,
    },
    updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : base.updatedAt,
  };
}

export function getBrowserStorage(): StorageLike | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const probe = "normatif:probe";
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadSession(storage: StorageLike | null): { data: SessionData; status: LoadStatus } {
  if (!storage) return { data: createDefaultSession(), status: "unavailable" };
  let text: string | null;
  try {
    text = storage.getItem(STORAGE_KEY);
  } catch {
    return { data: createDefaultSession(), status: "unavailable" };
  }
  if (text === null) return { data: createDefaultSession(), status: "empty" };
  try {
    return { data: sanitizeSession(JSON.parse(text)), status: "ok" };
  } catch {
    return { data: createDefaultSession(), status: "corrupt" };
  }
}

export function saveSession(storage: StorageLike | null, data: SessionData): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function clearSession(storage: StorageLike | null): void {
  try {
    storage?.removeItem(STORAGE_KEY);
  } catch {
    /* nothing else to do: the in-memory session is reset by the caller */
  }
}
