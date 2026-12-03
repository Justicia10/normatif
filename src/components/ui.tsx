import type { ReactNode } from "react";
import { CheckCircle2, Info, Lightbulb, Volume2, Square, XCircle } from "lucide-react";
import { useSpeech } from "../hooks/useSpeech";
import type { Clip } from "../audio/voice";
import { Art } from "../art/Art";
import type { ArtId } from "../art/scenes";

/** Status message that never relies on colour alone: icon + label + text. */
export function Feedback({
  kind,
  title,
  children,
}: {
  kind: "success" | "retry" | "info" | "hint";
  title: string;
  children?: ReactNode;
}) {
  const Icon = kind === "success" ? CheckCircle2 : kind === "retry" ? XCircle : kind === "hint" ? Lightbulb : Info;
  return (
    <div className={`feedback feedback--${kind}`} role="status">
      <Icon className="feedback__icon" aria-hidden="true" />
      <div>
        <p className="feedback__title">{title}</p>
        {children && <div className="feedback__body">{children}</div>}
      </div>
    </div>
  );
}

/** "Dengarkan" button. Renders nothing when the browser cannot speak. */
export function SpeakButton({
  id,
  text,
  clips,
  label = "Dengarkan",
}: {
  id: string;
  text?: string;
  clips?: Clip[];
  label?: string;
}) {
  const { supported, speakingId, speak, stop, error, missingIndonesianVoice } = useSpeech();
  if (!supported) return null;
  const speaking = speakingId === id;
  const content = clips ?? text ?? "";
  return (
    <span className="speak">
      <button
        type="button"
        className={`btn btn-soft btn-sm${speaking ? " is-speaking" : ""}`}
        aria-pressed={speaking}
        onClick={() => (speaking ? stop() : speak(id, content))}
      >
        {speaking ? <Square aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        {speaking ? "Berhenti" : label}
        {speaking && (
          <span className="speak__wave" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
      {error && (
        <span className="speak__error" role="status">
          Suara belum bisa diputar di perangkat ini. Kamu tetap bisa membaca teksnya.
        </span>
      )}
      {speaking && missingIndonesianVoice && (
        <span className="speak__note" role="status">
          Browser ini belum punya suara Bahasa Indonesia, jadi suaranya terdengar kaku. Untuk suara yang lebih alami, buka
          NORMATIF di Google Chrome atau Microsoft Edge yang tersambung internet.
        </span>
      )}
    </span>
  );
}

export function ChapterHero({
  badge,
  eyebrow,
  title,
  lead,
  image,
  principles,
  tone = "navy",
}: {
  badge: string;
  eyebrow: string;
  title: string;
  lead: string;
  image?: ArtId;
  principles?: string[];
  tone?: "navy" | "orange";
}) {
  return (
    <header className={`hero hero--${tone}`}>
      <div className="hero__text">
        <div className="hero__badge" aria-hidden="true">
          <span>BAB</span>
          <strong>{badge}</strong>
        </div>
        <div>
          <p className="hero__eyebrow">{eyebrow}</p>
          <h1 className="hero__title">{title}</h1>
          <p className="hero__lead">{lead}</p>
          {principles && (
            <ul className="chip-row" aria-label="Prinsip Pembelajaran Mendalam">
              {principles.map((p) => (
                <li key={p} className="chip chip--light">
                  {p}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {image && <Art id={image} className="hero__img" listen />}
    </header>
  );
}

export function SectionTitle({
  icon,
  children,
  id,
  tone = "navy",
}: {
  icon?: ReactNode;
  children: ReactNode;
  id?: string;
  tone?: "navy" | "orange";
}) {
  return (
    <h2 className={`section-title section-title--${tone}`} id={id}>
      {icon && <span className="section-title__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </h2>
  );
}

export function NumberBadge({ n, tone = "navy" }: { n: number | string; tone?: "navy" | "orange" }) {
  return (
    <span className={`num num--${tone}`} aria-hidden="true">
      {n}
    </span>
  );
}
