/**
 * DEV ONLY: stage used by scripts/make_film.py to render the Bab 1 pemantik
 * video frame by frame. Not part of the learning flow.
 *
 * The script calls window.__filmLoad(timeline) once, then window.__filmFrame(ms)
 * for each frame and takes a screenshot. All CSS animations are paused and set
 * to the scene time, so frames are exact regardless of render speed.
 */
import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Art } from "./Art";
import { pemantikFilm } from "../data/pemantikFilm";
import { wordAt } from "../audio/voice";
import { sentenceAround } from "../lib/sentences";

type TimelineScene = { start: number; end: number; words: number[] };

declare global {
  interface Window {
    __filmLoad?: (timeline: TimelineScene[]) => void;
    __filmFrame?: (ms: number) => void;
  }
}

const FADE = 350;

export function FilmStage() {
  const [timeline, setTimeline] = useState<TimelineScene[]>([]);
  const [ms, setMs] = useState(0);

  useEffect(() => {
    window.__filmLoad = (t) => flushSync(() => setTimeline(t));
    window.__filmFrame = (t) => {
      flushSync(() => setMs(t));
      const index = timeline.findIndex((s) => t < s.end);
      const local = index >= 0 ? t - timeline[index].start : 0;
      for (const anim of document.getAnimations()) {
        anim.pause();
        anim.currentTime = local;
      }
    };
    document.documentElement.classList.add("film-mode");
    return () => document.documentElement.classList.remove("film-mode");
  }, [timeline]);

  const index = Math.max(
    0,
    timeline.findIndex((s) => ms < s.end),
  );
  const scene = pemantikFilm.scenes[index];
  const slot = timeline[index];
  if (!scene || !slot) return <div className="film" data-ready="false" />;

  const local = ms - slot.start;
  const opacity = Math.min(1, local / FADE, (slot.end - ms) / FADE);
  const word = wordAt(slot.words, local);
  const text = scene.narration;
  const [from, to] = word
    ? sentenceAround(text, word[0])
    : sentenceAround(text, 0);

  return (
    <div className="film" data-ready="true">
      <div
        className="film__content"
        style={{ opacity: Math.max(0, opacity) }}
        key={scene.id}
      >
        {scene.heading && <h1 className="film__heading">{scene.heading}</h1>}
        <div className={`film__art${scene.heading ? " film__art--small" : ""}`}>
          <Art id={scene.art} fit="cover" decorative tappable={false} />
        </div>
      </div>
      <p className="film__sub">
        <span>
          {word ? (
            <>
              {text.slice(from, word[0]).trimStart()}
              <mark>{text.slice(word[0], word[1])}</mark>
              {text.slice(word[1], to)}
            </>
          ) : (
            text.slice(from, to).trim()
          )}
        </span>
      </p>
      <p className="film__tag">NORMATIF · Animasi ilustrasi Bab 1</p>
    </div>
  );
}
