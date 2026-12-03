import { useState } from "react";
import { Volume2 } from "lucide-react";
import { scenes, type ArtId } from "./scenes";
import { artCatalog } from "./catalog";
import { playSfx } from "../audio/sfx";
import { useSpeech } from "../hooks/useSpeech";
import { artClips } from "../audio/clips";

type ArtProps = {
  id: ArtId;
  className?: string;
  /** "cover" fills the box (may crop edges); "contain" shows the whole picture. */
  fit?: "cover" | "contain";
  /** Show the small "listen" button that describes the picture aloud. */
  listen?: boolean;
  /** Purely decorative: hidden from screen readers (e.g. inside a labelled button). */
  decorative?: boolean;
  /** Tapping the picture plays its sound effect. Turn off inside other buttons. */
  tappable?: boolean;
};

/** An animated cartoon illustration with an optional sound. */
export function Art({ id, className = "", fit = "cover", listen = false, decorative = false, tappable = true }: ArtProps) {
  const Scene = scenes[id];
  const { caption, sfx } = artCatalog[id];
  const { supported, speakingId, speak, stop } = useSpeech();
  const [bounce, setBounce] = useState(0);
  const speakId = `art-${id}`;
  const speaking = speakingId === speakId;

  const poke = () => {
    playSfx(sfx);
    setBounce((n) => n + 1);
  };

  return (
    <div className={`art ${className}`}>
      <svg
        key={bounce}
        className={`art__svg${bounce ? " is-poked" : ""}`}
        viewBox="0 0 400 300"
        preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : caption}
        aria-hidden={decorative ? true : undefined}
        focusable="false"
        onClick={tappable ? poke : undefined}
      >
        <Scene />
      </svg>
      {listen && supported && (
        <button
          type="button"
          className={`art__listen${speaking ? " is-speaking" : ""}`}
          aria-pressed={speaking}
          aria-label={speaking ? "Berhenti" : "Dengarkan gambar"}
          title={speaking ? "Berhenti" : "Dengarkan gambar"}
          onClick={() => {
            if (speaking) return stop();
            poke();
            speak(speakId, artClips(id));
          }}
        >
          <Volume2 aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
