/**
 * Narrator: the single place where spoken audio is played, so two readings
 * never overlap.
 *
 * For each clip it first looks for a recorded file (see ./recorded.ts). If
 * there is none, it uses the browser's speech engine, tuned to sound
 * friendlier: the most natural Indonesian voice available, a higher,
 * child-like pitch, a calm rate, and short pauses between sentences.
 * Characters in the story get their own pitch so they sound different.
 */
import { recordedClips } from "./recorded";
import { wordTimings } from "./timings";

export type VoiceRole = "narrator" | "girl" | "boy" | "leader" | "adult";

export type Clip = {
  text: string;
  role?: VoiceRole;
  /** Key of a recorded file in recorded.ts (optional). */
  recordingId?: string;
};

type State = {
  speakingId: string | null;
  error: boolean;
  /** True after a reading that had no Indonesian voice to use (it then sounds stiff). */
  missingIndonesianVoice: boolean;
};

const ROLE_TUNING: Record<VoiceRole, { pitch: number; rate: number }> = {
  narrator: { pitch: 1.35, rate: 0.95 },
  girl: { pitch: 1.6, rate: 1.0 },
  boy: { pitch: 1.25, rate: 1.02 },
  leader: { pitch: 1.45, rate: 0.94 },
  adult: { pitch: 1.0, rate: 0.95 },
};

let state: State = { speakingId: null, error: false, missingIndonesianVoice: false };
const listeners = new Set<(s: State) => void>();
let runToken = 0;
let currentAudio: HTMLAudioElement | null = null;

function emit(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn(state));
}

export function subscribeNarrator(fn: (s: State) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ---------- what is being read right now (for the reading bar) ---------- */

/** The clip text being read and the character range of the current word (start === end: no word yet). */
export type Reading = { text: string; start: number; end: number } | null;

let reading: Reading = null;
const readingListeners = new Set<(r: Reading) => void>();

function setReading(next: Reading) {
  if (next === reading) return;
  if (next && reading && next.text === reading.text && next.start === reading.start && next.end === reading.end) return;
  reading = next;
  readingListeners.forEach((fn) => fn(reading));
}

export function subscribeReading(fn: (r: Reading) => void) {
  readingListeners.add(fn);
  return () => {
    readingListeners.delete(fn);
  };
}

export function currentReading() {
  return reading;
}

/** Index of the word being spoken at `ms`, from flat [start, end, charStart, charEnd, ...] timings. */
export function wordAt(timings: number[], ms: number): [number, number] | null {
  let found: [number, number] | null = null;
  for (let i = 0; i < timings.length; i += 4) {
    if (timings[i] <= ms) found = [timings[i + 2], timings[i + 3]];
    else break;
  }
  return found;
}

export function narratorState() {
  return state;
}

export function speechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}

export function narratorSupported(): boolean {
  return speechSupported() || Object.keys(recordedClips).length > 0;
}

/* ---------- choosing the friendliest voice ---------- */

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  let score = 0;
  if (v.lang?.toLowerCase().replace("_", "-").startsWith("id")) score += 10;
  else return -1;
  if (name.includes("natural") || name.includes("neural")) score += 6;
  if (name.includes("online")) score += 3;
  if (name.includes("google")) score += 4;
  // Female Indonesian voices (e.g. "Gadis", "Damayanti") sound closer to a child when pitched up.
  if (name.includes("gadis") || name.includes("damayanti") || name.includes("female")) score += 2;
  return score;
}

function pickVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice !== undefined && cachedVoice !== null) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const best = voices
    .map((v) => ({ v, s: scoreVoice(v) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)[0];
  cachedVoice = best?.v ?? null;
  return cachedVoice;
}

if (speechSupported()) {
  // Voice lists load asynchronously in Chrome/Edge.
  window.speechSynthesis.addEventListener?.("voiceschanged", () => {
    cachedVoice = undefined;
  });
}

/** Split into sentences so the reading has natural pauses (and long texts are not cut off). */
export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?…])\s+(?=[A-Z0-9“"(])/u)
    .map((s) => s.trim())
    .filter(Boolean);
}

function speakSentence(
  text: string,
  role: VoiceRole,
  token: number,
  onWord?: (charIndex: number, charLength: number) => void,
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (token !== runToken) return resolve();
    const u = new window.SpeechSynthesisUtterance(text);
    u.onboundary = (event) => {
      if (event.name && event.name !== "word") return;
      const length = event.charLength || (text.slice(event.charIndex).match(/^\S+/)?.[0].length ?? 0);
      onWord?.(event.charIndex, length);
    };
    const voice = pickVoice();
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "id-ID";
    u.pitch = ROLE_TUNING[role].pitch;
    u.rate = ROLE_TUNING[role].rate;
    u.onend = () => resolve();
    u.onerror = (event) => {
      if (event.error === "interrupted" || event.error === "canceled") resolve();
      else reject(new Error(event.error));
    };
    window.speechSynthesis.speak(u);
  });
}

function playFile(src: string, token: number, clip: Clip): Promise<void> {
  return new Promise((resolve, reject) => {
    if (token !== runToken) return resolve();
    const el = new Audio(src);
    currentAudio = el;
    const timings = clip.recordingId ? wordTimings[clip.recordingId] : undefined;
    setReading({ text: clip.text, start: 0, end: 0 });
    let frame = 0;
    const follow = () => {
      if (token !== runToken || el.paused) return;
      const word = timings ? wordAt(timings, el.currentTime * 1000) : null;
      if (word) setReading({ text: clip.text, start: word[0], end: word[1] });
      frame = requestAnimationFrame(follow);
    };
    el.onplaying = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(follow);
    };
    el.onended = () => {
      cancelAnimationFrame(frame);
      resolve();
    };
    el.onerror = () => {
      cancelAnimationFrame(frame);
      reject(new Error("audio-file"));
    };
    el.play().catch(reject);
  });
}

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function stopNarrator() {
  runToken += 1;
  if (speechSupported()) window.speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if (state.speakingId !== null) emit({ speakingId: null });
  setReading(null);
}

/** Read a list of clips one after another. Starting a new reading stops the old one. */
export async function speakClips(id: string, clips: Clip[]) {
  stopNarrator();
  const token = runToken;
  emit({ speakingId: id, error: false });
  try {
    for (const clip of clips) {
      if (token !== runToken) return;
      const role = clip.role ?? "narrator";
      const file = clip.recordingId ? recordedClips[clip.recordingId] : undefined;
      if (file) {
        try {
          await playFile(file, token, clip);
          await pause(180);
          continue;
        } catch {
          /* fall back to the speech engine below */
        }
      }
      if (!speechSupported()) throw new Error("no-speech");
      if (!pickVoice() && !state.missingIndonesianVoice) emit({ missingIndonesianVoice: true });
      setReading({ text: clip.text, start: 0, end: 0 });
      let cursor = 0;
      for (const sentence of splitSentences(clip.text)) {
        if (token !== runToken) return;
        const base = Math.max(0, clip.text.indexOf(sentence, cursor));
        cursor = base + sentence.length;
        await speakSentence(sentence, role, token, (i, len) =>
          setReading({ text: clip.text, start: base + i, end: base + i + len }),
        );
        await pause(role === "narrator" ? 220 : 140);
      }
      await pause(260);
    }
    if (token === runToken) {
      emit({ speakingId: null });
      setReading(null);
    }
  } catch {
    if (token === runToken) {
      emit({ speakingId: null, error: true });
      setReading(null);
    }
  }
}
