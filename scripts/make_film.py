"""
Render the Bab 1 pemantik video (animated illustration) for NORMATIF.

Pipeline, all local except the narration voice:
  1. Narration per scene with edge-tts (same child-like narrator voice as the app),
     including word timings for the karaoke subtitles.
  2. Frames: the app's own cartoon scenes on the dev-only /film-pemantik stage,
     rendered frame by frame in headless Microsoft Edge (Playwright). Every CSS
     animation is paused and set to the exact frame time.
  3. ffmpeg (from imageio-ffmpeg) joins frames and audio into public/video/pemantik.mp4,
     and a WebVTT caption file is written to public/video/pemantik.vtt.

Usage (from the normatif folder, with the dev server running: npm run dev):
    npm run narration:export          # writes scripts/film.json from src/data/pemantikFilm.ts
    python scripts/make_film.py       # optional: --url http://localhost:5173
"""
import asyncio
import json
import re
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from playwright.sync_api import sync_playwright

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_audio import synth  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
FILM = ROOT / "scripts" / "film.json"
WORK = ROOT / "scripts" / ".film-build"
OUT_DIR = ROOT / "public" / "video"
FPS = 24
LEAD_MS = 700  # silence before the narration of each scene
TAIL_MS = 1100  # pause after it, so children can look at the picture
FIRST_EXTRA_MS = 600
LAST_EXTRA_MS = 2500
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def duration_ms(path):
    info = subprocess.run([FFMPEG, "-i", str(path)], capture_output=True, text=True).stderr
    h, m, s = re.search(r"Duration: (\d+):(\d+):([\d.]+)", info).groups()
    return round((int(h) * 3600 + int(m) * 60 + float(s)) * 1000)


def vtt_time(ms):
    h, rest = divmod(ms, 3_600_000)
    m, rest = divmod(rest, 60_000)
    s, ms = divmod(rest, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}.{ms:03d}"


def sentence_cues(text, words, offset):
    """One caption cue per sentence, timed by its first and last spoken word."""
    cues = []
    for match in re.finditer(r"[^.!?]+[.!?]*", text):
        lo, hi = match.start(), match.end()
        inside = [words[i : i + 4] for i in range(0, len(words), 4) if lo <= words[i + 2] < hi]
        if not inside:
            continue
        cues.append((offset + inside[0][0], offset + inside[-1][1] + 250, match.group().strip()))
    return cues


async def narrate(scenes):
    WORK.mkdir(parents=True, exist_ok=True)
    return await asyncio.gather(*(synth(s["narration"], "narrator", WORK / f"{s['id']}.mp3") for s in scenes))


def main():
    url = sys.argv[sys.argv.index("--url") + 1] if "--url" in sys.argv else "http://localhost:5173"
    scenes = json.loads(FILM.read_text(encoding="utf8"))
    print("1/3 narration…")
    all_words = asyncio.run(narrate(scenes))

    timeline, t = [], 0
    for i, (scene, words) in enumerate(zip(scenes, all_words)):
        lead = LEAD_MS + (FIRST_EXTRA_MS if i == 0 else 0)
        tail = TAIL_MS + (LAST_EXTRA_MS if i == len(scenes) - 1 else 0)
        length = lead + duration_ms(WORK / f"{scene['id']}.mp3") + tail
        shifted = [v + lead if k % 4 < 2 else v for k, v in enumerate(words)]
        timeline.append({"start": t, "end": t + length, "words": shifted, "audioAt": t + lead})
        t += length
    total = t
    print(f"   total {total / 1000:.1f} s")

    # Audio track: every narration placed at its scene time.
    inputs, filters = [], []
    for i, (scene, slot) in enumerate(zip(scenes, timeline)):
        inputs += ["-i", str(WORK / f"{scene['id']}.mp3")]
        filters.append(f"[{i}:a]aresample=24000,adelay={slot['audioAt']}:all=1[a{i}]")
    mix = "".join(f"[a{i}]" for i in range(len(scenes)))
    filters.append(f"{mix}amix=inputs={len(scenes)}:normalize=0,apad,atrim=0:{total / 1000:.3f}[out]")
    audio = WORK / "narration.wav"
    subprocess.run(
        [FFMPEG, "-y", "-loglevel", "error", *inputs, "-filter_complex", ";".join(filters), "-map", "[out]", str(audio)],
        check=True,
    )

    print("2/3 frames…")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    video = OUT_DIR / "pemantik.mp4"
    encoder = subprocess.Popen(
        [
            FFMPEG, "-y", "-loglevel", "error",
            "-f", "image2pipe", "-framerate", str(FPS), "-i", "-",
            "-i", str(audio),
            "-c:v", "libx264", "-preset", "medium", "-crf", "24", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "96k", "-shortest", "-movflags", "+faststart",
            str(video),
        ],
        stdin=subprocess.PIPE,
    )
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge", headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 720}, device_scale_factor=1)
        page.goto(f"{url}/#/film-pemantik", wait_until="networkidle")
        page.wait_for_function("typeof window.__filmLoad === 'function'")
        page.evaluate("t => window.__filmLoad(t)", [{k: s[k] for k in ("start", "end", "words")} for s in timeline])
        page.wait_for_selector(".film[data-ready='true']")
        page.evaluate("document.fonts.ready")
        frames = total * FPS // 1000
        for n in range(frames):
            page.evaluate("ms => window.__filmFrame(ms)", n * 1000 / FPS)
            encoder.stdin.write(page.screenshot(type="jpeg", quality=92))
            if n % (FPS * 5) == 0:
                print(f"   {n}/{frames}")
        browser.close()
    encoder.stdin.close()
    if encoder.wait() != 0:
        sys.exit("ffmpeg failed")

    # Poster: a frame from the title scene, shown before the video plays.
    poster_ms = timeline[0]["audioAt"] + 400
    subprocess.run(
        [FFMPEG, "-y", "-loglevel", "error", "-ss", f"{poster_ms / 1000:.2f}", "-i", str(video),
         "-frames:v", "1", "-q:v", "4", str(OUT_DIR / "pemantik-poster.jpg")],
        check=True,
    )

    print("3/3 captions…")
    cues = []
    for scene, slot in zip(scenes, timeline):
        cues += sentence_cues(scene["narration"], slot["words"], slot["start"])
    vtt = ["WEBVTT", ""]
    for i, (start, end, text) in enumerate(cues, 1):
        vtt += [str(i), f"{vtt_time(start)} --> {vtt_time(end)}", text, ""]
    (OUT_DIR / "pemantik.vtt").write_text("\n".join(vtt), encoding="utf8")
    print(f"done: {video.relative_to(ROOT)} ({video.stat().st_size / 1e6:.1f} MB), {len(cues)} caption cues")


if __name__ == "__main__":
    main()
