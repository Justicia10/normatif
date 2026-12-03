/**
 * Shared types for NORMATIF.
 *
 * Content objects may carry `reviewRequired: true`. This flag is an internal
 * marker for teachers/developers that the text is a draft written to fill a
 * gap in the source material. It is never rendered to students.
 */

import type { ArtId } from "../art/scenes";
import type { VoiceRole } from "../audio/voice";

export type StudentProfile = {
  fullName: string;
  className: string;
};

export type NormId = "agama" | "kesusilaan" | "kesopanan" | "hukum";

export type NormType = {
  id: NormId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  source: string;
  example: string;
  consequenceOrSanction: string;
  explanation: string;
  art: ArtId;
  reviewRequired?: boolean;
  reviewNote?: string;
};

export type DetectiveCase = {
  id: string;
  number: number;
  text: string;
  art: ArtId;
  correctNormId: NormId;
  /** Shown after a correct answer: why this norm, and the impact. */
  reason: string;
  impact: string;
  /** Shown after a wrong answer: a nudge to think again, not the answer. */
  hint: string;
  reviewRequired?: boolean;
};

export type QuizOptionId = "A" | "B" | "C" | "D";

export type QuizOption = {
  id: QuizOptionId;
  text: string;
};

export type CriticalThinkingIndicator =
  | "interpretasi"
  | "analisis"
  | "evaluasi"
  | "inferensi"
  | "eksplanasi"
  | "refleksi-diri";

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctOptionId: QuizOptionId;
  explanation: string;
  art?: ArtId;
  /**
   * Indicator mapping. Left empty until a teacher validates the mapping;
   * per-indicator scores are not shown while any question is unmapped.
   */
  indicatorTags?: CriticalThinkingIndicator[];
  /** True when `explanation` is a draft that still needs teacher review. */
  reviewRequired?: boolean;
};

export type RoleCard = {
  id: string;
  /** Voice used when the role's line is read aloud. */
  voice: VoiceRole;
  number: number;
  title: string;
  art: ArtId;
  character: string;
  situation: string;
  line: string;
  howToPlay: string[];
  reviewRequired?: boolean;
};

export type StoryPanel = {
  id: string;
  /** Voice of the speaking character. */
  voice: VoiceRole;
  number: number;
  speaker: string;
  line: string;
  narration: string;
  art: ArtId;
};

export type GlossaryTerm = {
  term: string;
  definition: string;
  reviewRequired?: boolean;
};

/** Sections that carry a progress status. */
export type SectionId =
  | "petunjuk"
  | "orientasi"
  | "bab-1"
  | "bab-2"
  | "bab-3"
  | "bab-4"
  | "refleksi";

export type SectionProgress = {
  visited: boolean;
  completed: boolean;
};

export type SceneJudgement = "tertib" | "tidak-tertib";

export type ObserverRating = "sesuai" | "belum-sesuai";

export type SessionData = {
  profile: StudentProfile | null;
  progress: Record<SectionId, SectionProgress>;
  chapterOne: {
    sceneJudgements: Record<string, SceneJudgement>;
    pemantikAnswers: string[];
    discussionViewed: boolean;
  };
  chapterTwo: {
    openedNorms: NormId[];
    /** Latest choice per case. */
    detectiveChoices: Record<string, NormId>;
  };
  chapterThree: {
    storyStep: number;
    openedRoles: string[];
    observerRatings: Record<string, ObserverRating>;
    observerNotes: string[];
  };
  quiz: {
    answers: Record<string, QuizOptionId>;
    currentIndex: number;
    /** ISO time of the last submission, or null while still answering. */
    submittedAt: string | null;
    attempts: number;
  };
  reflection: {
    answers: string[];
    commitments: string[];
    finishedAt: string | null;
  };
  updatedAt: string;
};

export type QuizResult = {
  total: number;
  answered: number;
  correct: number;
  /** Rounded score shown to students (0–100). */
  score: number;
  passed: boolean;
  perQuestion: Array<{
    questionId: string;
    chosen: QuizOptionId | null;
    correct: boolean;
  }>;
};
