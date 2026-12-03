import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, onMuteChange, playSfx, setMuted } from "../audio/sfx";

/** Turns the small sound effects on or off. Narration buttons are not affected. */
export function SoundToggle() {
  const [muted, setMutedState] = useState(isMuted);
  useEffect(() => onMuteChange(setMutedState), []);
  const label = muted ? "Nyalakan efek suara" : "Matikan efek suara";
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={!muted}
      aria-label={label}
      title={label}
      onClick={() => {
        setMuted(!muted);
        if (muted) playSfx("pop");
      }}
    >
      {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
    </button>
  );
}
