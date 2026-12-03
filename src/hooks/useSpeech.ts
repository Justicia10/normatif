import { useCallback, useEffect, useState } from "react";
import { narratorState, narratorSupported, speakClips, stopNarrator, subscribeNarrator, type Clip } from "../audio/voice";

/**
 * Spoken narration. Only runs after an explicit user action. All buttons
 * share one narrator, so starting a reading stops any other.
 * When neither speech nor recordings are available, `supported` is false
 * and callers must hide the button.
 */
export function useSpeech() {
  const [supported] = useState(narratorSupported);
  const [state, setState] = useState(narratorState);

  useEffect(() => subscribeNarrator(setState), []);

  const speak = useCallback((id: string, content: string | Clip[]) => {
    void speakClips(id, typeof content === "string" ? [{ text: content }] : content);
  }, []);

  const stop = useCallback(() => stopNarrator(), []);

  return {
    supported,
    speakingId: state.speakingId,
    error: state.error,
    missingIndonesianVoice: state.missingIndonesianVoice,
    speak,
    stop,
  };
}

/** Stops any reading when the page changes. Used once in the app shell. */
export function useStopNarrationOnLeave(key: string) {
  useEffect(() => () => stopNarrator(), [key]);
}
