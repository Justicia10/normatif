"""
Compose the calm background music loop for NORMATIF (original, generated here; no samples).

A soft pad on four gentle chords plus a sparse music-box melody in the major
pentatonic scale, with a light echo. The end wraps into the start, so the
file loops without a click. Output: public/audio/music/ambient.mp3

Usage (from the normatif folder):  python scripts/make_music.py
Needs: numpy, imageio-ffmpeg.
"""
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "audio" / "music" / "ambient.mp3"
SR = 32000
BAR = 4.0  # seconds per chord
CHORDS = [  # MIDI notes: Cmaj7, Am7, Fmaj7, G6 (sus feel)
    [48, 55, 64, 71],
    [45, 52, 60, 67],
    [41, 48, 57, 64],
    [43, 50, 59, 64],
]
CYCLES = 4  # 4 chords x 4 s x 4 = 64 s loop
PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79]
rng = np.random.default_rng(7)


def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def pad_note(freq, dur):
    t = np.arange(int(dur * SR)) / SR
    # soft tone: fundamental + quiet octave + slight detune for warmth
    tone = np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 1.003 * t) + 0.12 * np.sin(4 * np.pi * freq * t)
    attack, release = 1.4, 1.6
    env = np.minimum(1, t / attack) * np.minimum(1, (dur - t) / release)
    return tone * np.clip(env, 0, 1) ** 1.5


def bell(freq, dur=2.6):
    t = np.arange(int(dur * SR)) / SR
    tone = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2.0 * t) + 0.12 * np.sin(2 * np.pi * freq * 3.01 * t)
    env = np.exp(-t * 2.2) * np.minimum(1, t / 0.008)
    return tone * env


def main():
    length = BAR * len(CHORDS) * CYCLES
    total = int((length + 6) * SR)  # extra tail, wrapped to the start below
    mix = np.zeros(total)

    pad_dur = BAR + 1.6  # overlap the next chord for smooth changes
    for c in range(CYCLES):
        for i, chord in enumerate(CHORDS):
            start = int(((c * len(CHORDS) + i) * BAR) * SR)
            for note in chord:
                seg = pad_note(hz(note), pad_dur) * 0.085
                mix[start : start + len(seg)] += seg

    # music box: 0-3 notes per bar, on the beat grid, chosen from the scale
    beat = BAR / 4
    for b in range(len(CHORDS) * CYCLES):
        chord = CHORDS[b % len(CHORDS)]
        friendly = [n for n in PENTA if (n % 12) in {x % 12 for x in chord}] or PENTA
        for step in sorted(rng.choice(8, size=rng.integers(1, 4), replace=False)):
            note = rng.choice(friendly if rng.random() < 0.7 else PENTA)
            start = int((b * BAR + step * beat / 2) * SR)
            seg = bell(hz(note + 12)) * 0.06
            mix[start : start + len(seg)] += seg[: total - start]

    # light echo
    for delay, gain in ((0.43, 0.32), (0.86, 0.16), (1.29, 0.08)):
        d = int(delay * SR)
        mix[d:] += mix[:-d] * gain

    # wrap the tail into the beginning for a seamless loop
    n = int(length * SR)
    loop = mix[:n].copy()
    tail = mix[n:]
    loop[: len(tail)] += tail

    loop /= np.max(np.abs(loop)) / 0.6
    stereo = np.stack([loop, np.roll(loop, int(0.012 * SR))], axis=1)  # tiny widening
    pcm = (stereo * 32767).astype("<i2")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    tmp = OUT.with_suffix(".wav")
    with wave.open(str(tmp), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    subprocess.run(
        [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", str(tmp), "-c:a", "libmp3lame", "-b:a", "80k", str(OUT)],
        check=True,
    )
    tmp.unlink()
    print(f"{OUT.relative_to(ROOT)}: {length:.0f} s, {OUT.stat().st_size / 1e3:.0f} kB")


if __name__ == "__main__":
    main()
