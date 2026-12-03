/**
 * Every spoken text in the app, in one place.
 *
 * Components build their read-aloud content with these helpers, and
 * `scripts/export-narration.ts` uses `allClips()` to generate the recorded
 * MP3 files. Both therefore always speak exactly the same words.
 * Each clip has a stable `recordingId` (= file name in public/audio/).
 */
import type { Clip, VoiceRole } from "./voice";
import { artCatalog } from "../art/catalog";
import type { ArtId } from "../art/scenes";
import { pemantikDiscussion, pemantikQuestions, whatIsNorm } from "../data/chapterOne";
import { normNarration, norms } from "../data/norms";
import { roleCards, storyPanels } from "../data/roleplay";
import { quizQuestions } from "../data/quiz";
import { glossary } from "../data/glossary";
import type { GlossaryTerm, NormType, QuizQuestion, RoleCard, StoryPanel } from "../types";

export const artClips = (id: ArtId): Clip[] => [{ text: artCatalog[id].caption, recordingId: `art-${id}` }];

export const whatIsNormClips = (): Clip[] => [{ text: whatIsNorm.join(" "), recordingId: "apa-norma" }];

export const discussionClips = (): Clip[] =>
  pemantikQuestions.map((q, i) => ({ text: `${q} ${pemantikDiscussion[i]}`, recordingId: `pembahasan-${i + 1}` }));

export const normClips = (norm: NormType): Clip[] => [{ text: normNarration(norm), recordingId: `norma-${norm.id}` }];

export const storyPanelClips = (p: StoryPanel): Clip[] => [
  { text: `${p.narration} ${p.speaker.replace(" / ", " atau ")} berkata:`, recordingId: `cerita-${p.number}-narasi` },
  { text: p.line, role: p.voice, recordingId: `cerita-${p.number}-dialog` },
];

export const roleClips = (role: RoleCard): Clip[] => [
  { text: `${role.title}. ${role.character} ${role.situation} Kalimatmu:`, recordingId: `peran-${role.id}-1` },
  { text: role.line.replace(/[“”]/g, ""), role: role.voice, recordingId: `peran-${role.id}-dialog` },
  { text: role.howToPlay.join(" "), recordingId: `peran-${role.id}-2` },
];

const endSentence = (t: string) => (/[.!?]$/.test(t) ? t : `${t}.`);

export const questionClips = (q: QuizQuestion): Clip[] => [
  {
    text: `${endSentence(q.prompt.replace(/\s*\.\.\.$/, ""))} ${q.options.map((o) => `${o.id}. ${o.text}`).join(" ")}`,
    recordingId: `soal-${q.id}`,
  },
];

export const termSlug = (term: string) => term.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const glossaryClips = (t: GlossaryTerm): Clip[] => [
  { text: `${t.term}. ${t.definition}`, recordingId: `istilah-${termSlug(t.term)}` },
];

/** Flat list of every clip, for the recording generator. */
export function allClips(): Array<{ id: string; text: string; role: VoiceRole }> {
  const list: Clip[] = [
    ...(Object.keys(artCatalog) as ArtId[]).flatMap(artClips),
    ...whatIsNormClips(),
    ...discussionClips(),
    ...norms.flatMap(normClips),
    ...storyPanels.flatMap(storyPanelClips),
    ...roleCards.flatMap(roleClips),
    ...quizQuestions.flatMap(questionClips),
    ...glossary.flatMap(glossaryClips),
  ];
  return list.map((c) => ({ id: c.recordingId!, text: c.text, role: c.role ?? "narrator" }));
}
