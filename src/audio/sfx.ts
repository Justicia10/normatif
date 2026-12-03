/**
 * Small sound effects synthesised with the Web Audio API.
 * No audio files and no network: everything is generated in the browser.
 * Sounds only play after a user action and respect the global mute switch.
 */

export type SfxName =
  | "pop"
  | "tap"
  | "correct"
  | "retry"
  | "flip"
  | "chime"
  | "bell"
  | "sparkle"
  | "fanfare"
  | "drop"
  | "clatter"
  | "whoosh"
  | "heart"
  | "horn"
  | "grumble"
  | "hmm"
  | "page";

const MUTE_KEY = "normatif:v1:muted";

let ctx: AudioContext | null = null;
let muted = readMuted();
const listeners = new Set<(muted: boolean) => void>();

function readMuted(): boolean {
  try {
    return typeof window !== "undefined" && window.localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}

export function isMuted() {
  return muted;
}

export function setMuted(value: boolean) {
  muted = value;
  try {
    window.localStorage.setItem(MUTE_KEY, value ? "1" : "0");
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  listeners.forEach((fn) => fn(value));
}

export function onMuteChange(fn: (muted: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx ??= new Ctor();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

type Tone = {
  freq: number;
  to?: number;
  at?: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
};

function tones(list: Tone[]) {
  const ac = audio();
  if (!ac) return;
  const master = ac.createGain();
  master.gain.value = 0.22;
  master.connect(ac.destination);
  const now = ac.currentTime;
  for (const t of list) {
    const start = now + (t.at ?? 0);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = t.type ?? "sine";
    osc.frequency.setValueAtTime(t.freq, start);
    if (t.to) osc.frequency.exponentialRampToValueAtTime(t.to, start + t.dur);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(t.gain ?? 0.8, start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, start + t.dur);
    osc.connect(g).connect(master);
    osc.start(start);
    osc.stop(start + t.dur + 0.05);
  }
}

function noise(dur: number, { at = 0, gain = 0.5, filter = 1800 } = {}) {
  const ac = audio();
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = filter;
  const g = ac.createGain();
  g.gain.value = gain * 0.25;
  src.connect(bp).connect(g).connect(ac.destination);
  src.start(ac.currentTime + at);
}

const recipes: Record<SfxName, () => void> = {
  tap: () => tones([{ freq: 660, dur: 0.06, type: "triangle", gain: 0.4 }]),
  pop: () => tones([{ freq: 420, to: 880, dur: 0.12, type: "sine" }]),
  correct: () =>
    tones([
      { freq: 784, dur: 0.14, type: "triangle" },
      { freq: 988, at: 0.1, dur: 0.14, type: "triangle" },
      { freq: 1319, at: 0.2, dur: 0.28, type: "triangle" },
    ]),
  retry: () =>
    tones([
      { freq: 392, dur: 0.16, type: "sine", gain: 0.6 },
      { freq: 330, at: 0.14, dur: 0.26, type: "sine", gain: 0.6 },
    ]),
  flip: () => noise(0.18, { filter: 2600, gain: 0.6 }),
  chime: () =>
    tones([
      { freq: 1047, dur: 0.5, type: "sine", gain: 0.5 },
      { freq: 1568, at: 0.08, dur: 0.6, type: "sine", gain: 0.35 },
    ]),
  bell: () =>
    tones([
      { freq: 880, dur: 0.7, type: "sine", gain: 0.6 },
      { freq: 2217, dur: 0.4, type: "sine", gain: 0.2 },
      { freq: 880, at: 0.35, dur: 0.7, type: "sine", gain: 0.5 },
    ]),
  sparkle: () =>
    tones([1568, 1760, 2093, 2349].map((f, i) => ({ freq: f, at: i * 0.06, dur: 0.18, type: "sine" as const, gain: 0.4 }))),
  fanfare: () =>
    tones([
      { freq: 523, dur: 0.16, type: "square", gain: 0.25 },
      { freq: 659, at: 0.14, dur: 0.16, type: "square", gain: 0.25 },
      { freq: 784, at: 0.28, dur: 0.16, type: "square", gain: 0.25 },
      { freq: 1047, at: 0.42, dur: 0.5, type: "square", gain: 0.25 },
    ]),
  drop: () => tones([{ freq: 900, to: 300, dur: 0.18, type: "sine" }, { freq: 180, at: 0.17, dur: 0.12, type: "triangle", gain: 0.5 }]),
  clatter: () => {
    noise(0.12, { filter: 3200, gain: 0.8 });
    noise(0.1, { at: 0.1, filter: 4200, gain: 0.6 });
    tones([{ freq: 1800, at: 0.02, dur: 0.15, type: "triangle", gain: 0.25 }]);
  },
  whoosh: () => noise(0.35, { filter: 900, gain: 0.8 }),
  heart: () =>
    tones([
      { freq: 110, dur: 0.12, type: "sine", gain: 0.9 },
      { freq: 110, at: 0.18, dur: 0.14, type: "sine", gain: 0.9 },
    ]),
  horn: () =>
    tones([
      { freq: 392, dur: 0.18, type: "square", gain: 0.3 },
      { freq: 392, at: 0.24, dur: 0.24, type: "square", gain: 0.3 },
    ]),
  grumble: () => tones([{ freq: 160, to: 110, dur: 0.35, type: "sawtooth", gain: 0.25 }]),
  hmm: () => tones([{ freq: 300, to: 340, dur: 0.22, type: "sine", gain: 0.5 }, { freq: 340, to: 280, at: 0.2, dur: 0.25, type: "sine", gain: 0.5 }]),
  page: () => noise(0.22, { filter: 5000, gain: 0.5 }),
};

/** Play a short effect. Never throws; silent when muted or unsupported. */
export function playSfx(name: SfxName) {
  if (muted) return;
  try {
    recipes[name]();
  } catch {
    /* audio is optional: ignore failures */
  }
}
