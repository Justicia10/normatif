import { useEffect, useState } from "react";
import { Square } from "lucide-react";
import { sentenceAround } from "../lib/sentences";
import { currentReading, stopNarrator, subscribeReading, type Reading } from "../audio/voice";

/**
 * Subtitle-style bar at the bottom of the screen while something is read
 * aloud. The word being spoken lights up, so children can follow along.
 */
export function ReadingBar() {
  const [reading, setReading] = useState<Reading>(currentReading);
  useEffect(() => subscribeReading(setReading), []);
  if (!reading) return null;

  const { text, start, end } = reading;
  const [from, to] = sentenceAround(text, start);
  const before = text.slice(from, start).trimStart();
  const word = text.slice(start, end);
  const after = text.slice(end, to);

  return (
    <div className="reading-bar">
      <p className="reading-bar__text" aria-hidden="true">
        {before}
        {word && <mark className="reading-bar__word">{word}</mark>}
        {after}
      </p>
      <button type="button" className="reading-bar__stop" onClick={stopNarrator}>
        <Square aria-hidden="true" />
        Berhenti
      </button>
    </div>
  );
}
