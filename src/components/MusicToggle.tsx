import { useEffect, useState } from "react";
import { Music } from "lucide-react";
import { isMusicOn, onMusicChange, setMusicOn } from "../audio/music";

/** Turns the background music on or off (remembered on this device). */
export function MusicToggle({ className = "" }: { className?: string }) {
  const [on, setOn] = useState(isMusicOn);
  useEffect(() => onMusicChange(setOn), []);
  const label = on ? "Matikan musik latar" : "Nyalakan musik latar";
  return (
    <button
      type="button"
      className={`sound-toggle music-toggle${on ? "" : " is-off"} ${className}`}
      aria-pressed={on}
      aria-label={label}
      title={label}
      onClick={() => setMusicOn(!on)}
    >
      <Music aria-hidden="true" />
    </button>
  );
}
