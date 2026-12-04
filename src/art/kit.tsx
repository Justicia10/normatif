/**
 * Cartoon illustration kit for NORMATIF.
 *
 * Every drawing in the app is composed from these parts, so the style stays
 * consistent: soft shapes, dark outline, flat colours, gentle motion.
 *
 * Animation rule: anything that moves is drawn around its own pivot (0,0)
 * inside an outer <g transform>. The CSS animation runs on an inner <g>, so
 * it never overrides a positioning transform. All motion stops under
 * prefers-reduced-motion (see styles/art.css).
 */
import type { ReactNode } from "react";

export const INK = "#2a3a4f";
export const SKIN = ["#f7cfa8", "#eab68c", "#c98f63", "#a8714a"] as const;
export const HAIR = ["#2b1e16", "#3d2a1d", "#1d1d2b", "#5a3a22"] as const;
export const RED = "#d94a40";
export const GOLD = "#f6c343";

const SW = 2.6; // outline width

/* ------------------------------------------------------------------ */
/* Kid / adult character                                               */
/* ------------------------------------------------------------------ */

export type Expression =
  | "smile"
  | "grin"
  | "sad"
  | "angry"
  | "surprised"
  | "worried"
  | "shout"
  | "neutral"
  | "smirk"
  | "calm";

export type HairStyle = "short" | "spiky" | "long" | "ponytail" | "hijab" | "bun" | "bald-ish";

export type ArmPose =
  | "down"
  | "wave"
  | "raise"
  | "point"
  | "hips"
  | "think"
  | "pray"
  | "cross"
  | "hold"
  | "cheer"
  | "open"
  | "behind"
  | "stop";

type ArmSpec = { upper: number; bend?: number; anim?: string };

/** Upper-arm angle (deg, 0 = hanging down) and forearm bend for each pose. Right arm; left is mirrored. */
const POSES: Record<ArmPose, { left: ArmSpec; right: ArmSpec }> = {
  down: { left: { upper: 12 }, right: { upper: -12 } },
  wave: { left: { upper: 12 }, right: { upper: -150, anim: "a-wave" } },
  raise: { left: { upper: 12 }, right: { upper: -168 } },
  point: { left: { upper: 12 }, right: { upper: -88 } },
  hips: { left: { upper: 38, bend: -110 }, right: { upper: -38, bend: 110 } },
  think: { left: { upper: -20, bend: -95 }, right: { upper: 22, bend: 150 } },
  pray: { left: { upper: -18, bend: -118 }, right: { upper: 18, bend: 118 } },
  cross: { left: { upper: -14, bend: -88 }, right: { upper: 14, bend: 88 } },
  hold: { left: { upper: -8, bend: -70 }, right: { upper: 8, bend: 70 } },
  cheer: { left: { upper: 148, anim: "a-cheer-l" }, right: { upper: -148, anim: "a-cheer" } },
  open: { left: { upper: 60 }, right: { upper: -60 } },
  behind: { left: { upper: -10 }, right: { upper: 18, bend: 40 } },
  stop: { left: { upper: 12 }, right: { upper: -95, bend: -70 } },
};

export type KidProps = {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  skin?: string;
  hair?: HairStyle;
  hairColor?: string;
  hijabColor?: string;
  shirt?: string;
  bottom?: "shorts" | "skirt" | "pants" | "longskirt";
  bottomColor?: string;
  school?: boolean;
  expression?: Expression;
  pose?: ArmPose;
  adult?: boolean;
  sash?: boolean;
  hat?: "detective" | null;
  bob?: boolean;
  /** Small extra drawn in the character's hand area (right hand). */
  handItem?: ReactNode;
  delay?: number;
};

export function Kid({
  x,
  y,
  s = 1,
  flip = false,
  skin = SKIN[0],
  hair = "short",
  hairColor = HAIR[0],
  hijabColor = "#ffffff",
  shirt = "#ffffff",
  bottom: bottomProp = "shorts",
  bottomColor = RED,
  school = true,
  expression = "smile",
  pose = "down",
  adult = false,
  sash = false,
  hat = null,
  bob = true,
  handItem,
  delay = 0,
}: KidProps) {
  const legH = adult ? 54 : 40;
  const torsoTop = -(legH + 66);
  const torsoH = adult ? 52 : 44;
  const hipY = torsoTop + torsoH - 4;
  const shoulderY = torsoTop + 8;
  const headY = torsoTop - 30;
  const arms = POSES[pose];
  const sleeve = shirt;
  // A character in a hijab is always dressed modestly: long sleeves and an ankle-length skirt (or trousers).
  const modest = hair === "hijab";
  const bottom = modest && (bottomProp === "skirt" || bottomProp === "shorts") ? "longskirt" : bottomProp;
  const long = bottom === "pants" || bottom === "longskirt";

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0" rx="30" ry="6" fill="#1d3550" opacity="0.13" />
      <g className={bob ? "a-bob" : undefined} style={delay ? { animationDelay: `${delay}s` } : undefined}>
        {/* legs */}
        <rect x="-14" y={-legH - 4} width="10" height={legH} rx="4" fill={long ? bottomColor : skin} stroke={INK} strokeWidth={SW} />
        <rect x="4" y={-legH - 4} width="10" height={legH} rx="4" fill={long ? bottomColor : skin} stroke={INK} strokeWidth={SW} />
        {!long && <rect x="-14" y="-16" width="10" height="8" fill="#fff" />}
        {!long && <rect x="4" y="-16" width="10" height="8" fill="#fff" />}
        <ellipse cx="-10" cy="-5" rx="10" ry="5.5" fill="#2f2b33" stroke={INK} strokeWidth={SW} />
        <ellipse cx="10" cy="-5" rx="10" ry="5.5" fill="#2f2b33" stroke={INK} strokeWidth={SW} />

        {/* bottom */}
        {bottom === "skirt" || bottom === "longskirt" ? (
          <path
            d={`M-21 ${hipY - 2} L21 ${hipY - 2} L${bottom === "longskirt" ? 26 : 28} ${bottom === "longskirt" ? -10 : hipY + 26} L${bottom === "longskirt" ? -26 : -28} ${bottom === "longskirt" ? -10 : hipY + 26}Z`}
            fill={bottomColor}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
        ) : (
          <path
            d={`M-21 ${hipY - 2} L21 ${hipY - 2} L22 ${hipY + 24} L2 ${hipY + 24} L0 ${hipY + 10} L-2 ${hipY + 24} L-22 ${hipY + 24}Z`}
            fill={bottomColor}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
        )}

        {/* arms behind the body for "behind" pose */}
        {pose === "behind" && <Arm side={1} y={shoulderY} spec={arms.right} sleeve={sleeve} skin={skin} item={handItem} longSleeve={modest} />}

        {/* torso */}
        <rect x="-22" y={torsoTop} width="44" height={torsoH} rx="13" fill={shirt} stroke={INK} strokeWidth={SW} />
        {school && hair !== "hijab" && (
          <>
            <path d={`M-9 ${torsoTop + 1} L0 ${torsoTop + 10} L9 ${torsoTop + 1}`} fill="none" stroke={INK} strokeWidth="2" />
            <path d={`M-3 ${torsoTop + 9} L3 ${torsoTop + 9} L4 ${torsoTop + 26} L0 ${torsoTop + 30} L-4 ${torsoTop + 26}Z`} fill={RED} stroke={INK} strokeWidth="1.6" />
          </>
        )}
        {school && <circle cx="-12" cy={torsoTop + 18} r="3.2" fill="#e95c4f" stroke={INK} strokeWidth="1.2" />}
        {sash && (
          <path
            d={`M-20 ${torsoTop + 4} L-10 ${torsoTop + 2} L20 ${torsoTop + torsoH - 10} L12 ${torsoTop + torsoH - 2}Z`}
            fill={GOLD}
            stroke={INK}
            strokeWidth="1.8"
          />
        )}

        {/* neck */}
        <rect x="-5" y={torsoTop - 8} width="10" height="10" fill={skin} />

        {/* arms */}
        <Arm side={-1} y={shoulderY} spec={arms.left} sleeve={sleeve} skin={skin} longSleeve={modest} />
        {pose !== "behind" && (
          <Arm side={1} y={shoulderY} spec={arms.right} sleeve={sleeve} skin={skin} item={handItem} longSleeve={modest} />
        )}

        {/* head */}
        <g transform={`translate(0 ${headY})`}>
          <Head skin={skin} hair={hair} hairColor={hairColor} hijabColor={hijabColor} expression={expression} adult={adult} />
          {hat === "detective" && (
            <g>
              <path d="M-36 -14 Q0 -24 36 -14 Q30 -6 0 -8 Q-30 -6 -36 -14Z" fill="#9b6a3c" stroke={INK} strokeWidth={SW} />
              <path d="M-24 -14 Q-24 -42 0 -42 Q24 -42 24 -14Z" fill="#b98250" stroke={INK} strokeWidth={SW} />
              <rect x="-24" y="-20" width="48" height="6" fill="#7a4f2b" />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

function Arm({
  side,
  y,
  spec,
  sleeve,
  skin,
  item,
  longSleeve = false,
}: {
  side: 1 | -1;
  y: number;
  spec: ArmSpec;
  sleeve: string;
  skin: string;
  item?: ReactNode;
  /** Sleeve down to the wrist: only the hand shows. */
  longSleeve?: boolean;
}) {
  const upper = spec.upper;
  return (
    <g transform={`translate(${side * 20} ${y}) rotate(${upper})`}>
      <g className={spec.anim}>
        <rect x="-6.5" y="-4" width="13" height="24" rx="6.5" fill={sleeve} stroke={INK} strokeWidth={SW} />
        <g transform={`translate(0 18) rotate(${spec.bend ?? 0})`}>
          <rect
            x={longSleeve ? -6 : -5}
            y="-2"
            width={longSleeve ? 12 : 10}
            height="18"
            rx={longSleeve ? 6 : 5}
            fill={longSleeve ? sleeve : skin}
            stroke={INK}
            strokeWidth={SW}
          />
          <circle cx="0" cy="18" r="6.2" fill={skin} stroke={INK} strokeWidth={SW} />
          {item && <g transform="translate(0 22)">{item}</g>}
        </g>
      </g>
    </g>
  );
}

function Head({
  skin,
  hair,
  hairColor,
  hijabColor,
  expression,
  adult,
}: {
  skin: string;
  hair: HairStyle;
  hairColor: string;
  hijabColor: string;
  expression: Expression;
  adult: boolean;
}) {
  return (
    <g>
      {/* back hair */}
      {hair === "long" && <rect x="-31" y="-14" width="62" height="50" rx="20" fill={hairColor} stroke={INK} strokeWidth={SW} />}
      {hair === "ponytail" && (
        <g transform="translate(26 -14)">
          <g className="a-sway">
            <ellipse cx="10" cy="12" rx="10" ry="18" fill={hairColor} stroke={INK} strokeWidth={SW} />
          </g>
        </g>
      )}
      {hair === "bun" && <circle cx="0" cy="-32" r="12" fill={hairColor} stroke={INK} strokeWidth={SW} />}
      {hair === "hijab" && (
        <path
          d="M-34 2 C-36 -42 36 -42 34 2 L40 40 C22 50 -22 50 -40 40Z"
          fill={hijabColor}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}

      {/* ears + face */}
      {hair !== "hijab" && (
        <>
          <circle cx="-27" cy="2" r="6" fill={skin} stroke={INK} strokeWidth={SW} />
          <circle cx="27" cy="2" r="6" fill={skin} stroke={INK} strokeWidth={SW} />
        </>
      )}
      <circle cx="0" cy="0" r={hair === "hijab" ? 24 : 27} fill={skin} stroke={INK} strokeWidth={SW} />

      {/* front hair */}
      {(hair === "short" || hair === "ponytail" || hair === "bun" || hair === "long") && (
        <path
          d="M-28 2 C-30 -22 -15 -31 0 -31 C15 -31 30 -22 28 2 C25 -10 16 -16 4 -14 C-6 -18 -20 -12 -28 2Z"
          fill={hairColor}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}
      {hair === "spiky" && (
        <path
          d="M-28 2 C-31 -14 -26 -24 -20 -27 L-18 -38 L-8 -30 L0 -42 L8 -30 L18 -38 L20 -27 C26 -24 31 -14 28 2 C24 -10 14 -15 2 -13 C-8 -16 -20 -11 -28 2Z"
          fill={hairColor}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
      )}
      {hair === "bald-ish" && (
        <path d="M-27 -4 C-26 -22 -12 -29 0 -29 C12 -29 26 -22 27 -4 C20 -14 -20 -14 -27 -4Z" fill={hairColor} stroke={INK} strokeWidth={SW} />
      )}
      {hair === "hijab" && (
        <path d="M-25 -4 C-24 -30 24 -30 25 -4 C16 -16 -16 -16 -25 -4Z" fill={hijabColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      )}

      <Face expression={expression} adult={adult} />
    </g>
  );
}

function Face({ expression, adult }: { expression: Expression; adult: boolean }) {
  const brow = (() => {
    switch (expression) {
      case "angry":
      case "shout":
        return ["M-16 -13 L-5 -8", "M16 -13 L5 -8"];
      case "worried":
      case "sad":
        return ["M-16 -9 L-6 -13", "M16 -9 L6 -13"];
      case "surprised":
        return ["M-16 -15 Q-11 -19 -6 -15", "M16 -15 Q11 -19 6 -15"];
      default:
        return ["M-16 -11 Q-11 -14 -6 -11", "M16 -11 Q11 -14 6 -11"];
    }
  })();

  const mouth = (() => {
    switch (expression) {
      case "grin":
        return <path d="M-10 6 Q0 20 10 6Z" fill="#8b2e2e" stroke={INK} strokeWidth="2" strokeLinejoin="round" />;
      case "sad":
        return <path d="M-7 14 Q0 8 7 14" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      case "angry":
        return <path d="M-7 13 Q0 9 7 13" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      case "surprised":
        return <ellipse cx="0" cy="11" rx="4" ry="5" fill="#8b2e2e" stroke={INK} strokeWidth="2" />;
      case "worried":
        return <path d="M-7 12 q3.5 -3 7 0 t7 0" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      case "shout":
        return (
          <g>
            <ellipse cx="0" cy="11" rx="8" ry="8" fill="#8b2e2e" stroke={INK} strokeWidth="2" />
            <ellipse cx="0" cy="15" rx="4.5" ry="2.5" fill="#e77b7b" />
          </g>
        );
      case "neutral":
        return <path d="M-6 11 L6 11" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      case "smirk":
        return <path d="M-7 10 Q2 15 9 6" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      case "calm":
        return <path d="M-6 9 Q0 13 6 9" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
      default:
        return <path d="M-8 8 Q0 16 8 8" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />;
    }
  })();

  const closedEyes = expression === "calm";

  return (
    <g>
      <path d={brow[0]} stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d={brow[1]} stroke={INK} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {closedEyes ? (
        <g>
          <path d="M-14 -2 Q-10 2 -6 -2" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M6 -2 Q10 2 14 -2" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      ) : (
        <g transform="translate(0 -2)">
          <g className="a-blink">
            <ellipse cx="-10" cy="0" rx="3.4" ry={expression === "surprised" ? 5 : 4.2} fill={INK} />
            <ellipse cx="10" cy="0" rx="3.4" ry={expression === "surprised" ? 5 : 4.2} fill={INK} />
            <circle cx="-9" cy="-1.6" r="1.1" fill="#fff" />
            <circle cx="11" cy="-1.6" r="1.1" fill="#fff" />
          </g>
        </g>
      )}
      {!adult && <circle cx="-17" cy="7" r="4.4" fill="#f59a9a" opacity="0.55" />}
      {!adult && <circle cx="17" cy="7" r="4.4" fill="#f59a9a" opacity="0.55" />}
      {mouth}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Scenery and props                                                   */
/* ------------------------------------------------------------------ */

export function Sky({ from = "#bfe3fb", to = "#eaf6ff" }: { from?: string; to?: string }) {
  const id = `sky-${from.slice(1)}-${to.slice(1)}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id})`} />
    </>
  );
}

export function Ground({ y = 240, color = "#9fd69a", path }: { y?: number; color?: string; path?: string }) {
  return (
    <path
      d={path ?? `M0 ${y} C100 ${y - 10} 200 ${y + 8} 400 ${y - 6} L400 300 L0 300Z`}
      fill={color}
    />
  );
}

export function Floor({ y = 230, color = "#f3dcb8", line = "#e3c79c" }: { y?: number; color?: string; line?: string }) {
  return (
    <g>
      <rect x="0" y={y} width="400" height={300 - y} fill={color} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1={i * 56} y1={y} x2={i * 56 - 30} y2={300} stroke={line} strokeWidth="2" />
      ))}
    </g>
  );
}

export function Wall({ color = "#fdf1dc", y = 230 }: { color?: string; y?: number }) {
  return <rect x="0" y="0" width="400" height={y} fill={color} />;
}

export function Cloud({ x, y, s = 1, slow = false }: { x: number; y: number; s?: number; slow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={`a-drift-sm${slow ? " a-drift--slow" : ""}`}>
        <ellipse cx="0" cy="0" rx="34" ry="13" fill="#fff" />
        <circle cx="-12" cy="-7" r="13" fill="#fff" />
        <circle cx="9" cy="-11" r="16" fill="#fff" />
      </g>
    </g>
  );
}

export function Sun({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="a-spin-slow">
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="-2.5" y={-r - 16} width="5" height="11" rx="2.5" fill="#ffc94d" transform={`rotate(${i * 36})`} />
        ))}
      </g>
      <circle r={r} fill="#ffd35c" stroke="#f2b632" strokeWidth="2" />
    </g>
  );
}

export function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-6" y="-40" width="12" height="40" rx="3" fill="#a8744a" stroke={INK} strokeWidth={SW} />
      <g transform="translate(0 -52)">
        <g className="a-sway-tree">
          <circle cx="-16" cy="6" r="20" fill="#6cc070" stroke={INK} strokeWidth={SW} />
          <circle cx="16" cy="6" r="20" fill="#6cc070" stroke={INK} strokeWidth={SW} />
          <circle cx="0" cy="-12" r="24" fill="#7ccf7f" stroke={INK} strokeWidth={SW} />
        </g>
      </g>
    </g>
  );
}

export function Bush({ x, y, s = 1, color = "#74c477" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 C-34 -16 -18 -26 -8 -18 C-4 -32 18 -30 18 -16 C30 -20 36 -6 30 0Z" fill={color} stroke={INK} strokeWidth={SW} />
    </g>
  );
}

export function Flower({ x, y, color = "#ff8fa3" }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="0" y1="0" x2="0" y2="-14" stroke="#4f9a52" strokeWidth="2.4" />
      <g transform="translate(0 -16)">
        <g className="a-pulse">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx="0" cy="-5" r="4" fill={color} transform={`rotate(${a})`} />
          ))}
          <circle r="3" fill={GOLD} />
        </g>
      </g>
    </g>
  );
}

export function School({ x, y, s = 1, label = true }: { x: number; y: number; s?: number; label?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-120" y="-90" width="240" height="90" rx="6" fill="#fff4dd" stroke={INK} strokeWidth={SW} />
      <path d="M-132 -88 L0 -136 L132 -88Z" fill="#e2574c" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <rect x="-30" y="-110" width="60" height="22" rx="4" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="-99" r="8" fill="#fff" stroke={INK} strokeWidth="2" />
      <path d="M0 -99 L0 -104 M0 -99 L4 -97" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
      {[-96, -60, 40, 76].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="-74" width="26" height="22" rx="3" fill="#bfe3fb" stroke={INK} strokeWidth="2" />
          <line x1={wx + 13} y1="-74" x2={wx + 13} y2="-52" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}
      <rect x="-16" y="-44" width="32" height="44" rx="4" fill="#4f86c6" stroke={INK} strokeWidth={SW} />
      <circle cx="9" cy="-22" r="2.4" fill={GOLD} />
      {label && <rect x="-60" y="-86" width="120" height="8" rx="4" fill="#1769a6" opacity="0.25" />}
    </g>
  );
}

export function Flag({ x, y, h = 90 }: { x: number; y: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-2" y={-h} width="4" height={h} fill="#9aa7b4" stroke={INK} strokeWidth="1.4" />
      <circle cx="0" cy={-h - 3} r="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
      <g transform={`translate(2 ${-h + 2})`}>
        <g className="a-flag">
          <path d="M0 0 C10 -3 20 3 34 0 L34 12 C20 15 10 9 0 12Z" fill="#e2463d" stroke={INK} strokeWidth="1.6" />
          <path d="M0 12 C10 9 20 15 34 12 L34 24 C20 27 10 21 0 24Z" fill="#fff" stroke={INK} strokeWidth="1.6" />
        </g>
      </g>
    </g>
  );
}

export function Counter({ x, y, w = 150 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-56" width={w} height="56" rx="6" fill="#f3a65b" stroke={INK} strokeWidth={SW} />
      <rect x={-w / 2 - 6} y="-64" width={w + 12} height="12" rx="5" fill="#fbd29b" stroke={INK} strokeWidth={SW} />
      <rect x={-w / 2 + 12} y="-40" width={w - 24} height="10" rx="5" fill="#ffffff" opacity="0.45" />
      {/* food on the counter */}
      <g transform={`translate(${-w / 4} -66)`}>
        <ellipse cx="0" cy="0" rx="16" ry="5" fill="#fff" stroke={INK} strokeWidth="2" />
        <path d="M-10 -1 Q0 -14 10 -1Z" fill="#f7c86a" stroke={INK} strokeWidth="2" />
      </g>
      <g transform={`translate(${w / 4} -66)`}>
        <rect x="-7" y="-18" width="14" height="18" rx="3" fill="#bfe3fb" stroke={INK} strokeWidth="2" />
        <line x1="2" y1="-24" x2="0" y2="-16" stroke={INK} strokeWidth="2" />
      </g>
    </g>
  );
}

const signWidth = (text: string) => Math.max(88, text.length * 10.5 + 26);

export function SignBoard({ x, y, text = "KANTIN", color = "#1769a6" }: { x: number; y: number; text?: string; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-signWidth(text) / 2} y="-16" width={signWidth(text)} height="30" rx="8" fill={color} stroke={INK} strokeWidth={SW} />
      <text x="0" y="5" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="15" fill="#fff">
        {text}
      </text>
    </g>
  );
}

export function Bin({ x, y, color = "#4caf6a" }: { x: number; y: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-16 -44 L16 -44 L12 0 L-12 0Z" fill={color} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <rect x="-19" y="-50" width="38" height="8" rx="4" fill={color} stroke={INK} strokeWidth={SW} />
      <path d="M-5 -30 L0 -36 L5 -30 M0 -36 L0 -18" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Litter({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10 0 L-4 -8 L6 -6 L10 0Z" fill="#f2f2f2" stroke={INK} strokeWidth="2" />
      <rect x="14" y="-8" width="14" height="8" rx="2" fill="#ffcf5c" stroke={INK} strokeWidth="2" transform="rotate(-15 20 -4)" />
      <circle cx="-20" cy="-3" r="4" fill="#d77b4c" stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

export function StinkLines({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-10, 0, 10].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <path
            className="a-rise"
            style={{ animationDelay: `${i * 0.4}s` }}
            d="M0 0 q-4 -5 0 -10 t0 -10"
            fill="none"
            stroke="#8bb07a"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

export function Bubble({
  x,
  y,
  w = 80,
  h = 40,
  tail = "left",
  children,
  jagged = false,
  fill = "#fff",
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  tail?: "left" | "right" | "none";
  children?: ReactNode;
  jagged?: boolean;
  fill?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="a-pop">
        {jagged ? (
          <path
            d={`M${-w / 2} ${-h / 2} L${-w / 4} ${-h / 2 - 8} L0 ${-h / 2} L${w / 4} ${-h / 2 - 8} L${w / 2} ${-h / 2} L${w / 2 + 8} 0 L${w / 2} ${h / 2} L${w / 4} ${h / 2 + 8} L0 ${h / 2} L${-w / 4} ${h / 2 + 8} L${-w / 2} ${h / 2} L${-w / 2 - 8} 0Z`}
            fill={fill}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
        ) : (
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.4} fill={fill} stroke={INK} strokeWidth={SW} />
        )}
        {tail !== "none" && (
          <path
            d={tail === "left" ? `M${-w / 6} ${h / 2 - 1} L${-w / 4} ${h / 2 + 14} L${-w / 20} ${h / 2 - 1}` : `M${w / 6} ${h / 2 - 1} L${w / 4} ${h / 2 + 14} L${w / 20} ${h / 2 - 1}`}
            fill={fill}
            stroke={INK}
            strokeWidth={SW}
            strokeLinejoin="round"
          />
        )}
        {tail !== "none" && (
          <rect
            x={tail === "left" ? -w / 6 + 1 : w / 20 + 1}
            y={h / 2 - 4}
            width={Math.abs(w / 6 - w / 20) - 2}
            height="5"
            fill={fill}
          />
        )}
        {children}
      </g>
    </g>
  );
}

export function ThoughtBubble({ x, y, w = 70, h = 40, children }: { x: number; y: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="a-float">
        <ellipse cx="0" cy="0" rx={w / 2} ry={h / 2} fill="#fff" stroke={INK} strokeWidth={SW} />
        <circle cx={-w / 3} cy={h / 2 + 8} r="6" fill="#fff" stroke={INK} strokeWidth={SW} />
        <circle cx={-w / 2.2} cy={h / 2 + 20} r="3.5" fill="#fff" stroke={INK} strokeWidth={SW} />
        {children}
      </g>
    </g>
  );
}

export function Sparkle({ x, y, s = 1, color = GOLD, delay = 0 }: { x: number; y: number; s?: number; color?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="a-twinkle"
        style={{ animationDelay: `${delay}s` }}
        d="M0 -10 L2.6 -2.6 L10 0 L2.6 2.6 L0 10 L-2.6 2.6 L-10 0 L-2.6 -2.6Z"
        fill={color}
        stroke={INK}
        strokeWidth="1.2"
      />
    </g>
  );
}

export function Heart({ x, y, s = 1, color = "#ff6b81", beat = true }: { x: number; y: number; s?: number; color?: string; beat?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={beat ? "a-beat" : undefined}>
        <path d="M0 8 C-14 -2 -14 -14 -6 -14 C-2 -14 0 -10 0 -8 C0 -10 2 -14 6 -14 C14 -14 14 -2 0 8Z" fill={color} stroke={INK} strokeWidth="2" />
      </g>
    </g>
  );
}

export function QuestionMark({ x, y, s = 1, color = "#1769a6", delay = 0 }: { x: number; y: number; s?: number; color?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="a-float" style={{ animationDelay: `${delay}s` }}>
        <text x="0" y="0" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="34" fill={color} stroke={INK} strokeWidth="1.4">
          ?
        </text>
      </g>
    </g>
  );
}

export function CheckMark({ x, y, s = 1, ok = true }: { x: number; y: number; s?: number; ok?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="a-pop">
        <circle r="16" fill={ok ? "#3aa565" : "#e0574f"} stroke={INK} strokeWidth="2.4" />
        {ok ? (
          <path d="M-7 0 L-2 6 L8 -6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M-6 -6 L6 6 M6 -6 L-6 6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        )}
      </g>
    </g>
  );
}

export function Book({ x, y, s = 1, color = "#1769a6", label }: { x: number; y: number; s?: number; color?: string; label?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-22" y="-30" width="44" height="56" rx="4" fill={color} stroke={INK} strokeWidth={SW} />
      <rect x="-22" y="-30" width="8" height="56" fill="#000" opacity="0.15" />
      <rect x="-10" y="-20" width="26" height="14" rx="3" fill="#fff" opacity="0.9" />
      {label && (
        <text x="3" y="-9.5" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize={Math.min(8, 40 / label.length)} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

export function Board({
  x,
  y,
  w = 130,
  h = 90,
  title,
  lines = 4,
  ticks = true,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title?: string;
  lines?: number;
  ticks?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2 - 6} y={-h / 2 - 6} width={w + 12} height={h + 12} rx="10" fill="#c98a52" stroke={INK} strokeWidth={SW} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="6" fill="#fffdf7" stroke={INK} strokeWidth="2" />
      {title && (
        <text x="0" y={-h / 2 + 18} textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="13" fill="#064477">
          {title}
        </text>
      )}
      {Array.from({ length: lines }, (_, i) => {
        const ly = -h / 2 + (title ? 34 : 18) + i * 15;
        return (
          <g key={i}>
            {ticks && (
              <path
                d={`M${-w / 2 + 12} ${ly} l3 4 l6 -7`}
                fill="none"
                stroke="#2e8b57"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="a-pop"
                style={{ animationDelay: `${0.3 + i * 0.25}s` }}
              />
            )}
            <rect x={-w / 2 + (ticks ? 28 : 14)} y={ly - 3} width={w - (ticks ? 42 : 28) - (i % 2) * 18} height="6" rx="3" fill="#c9dded" />
          </g>
        );
      })}
    </g>
  );
}

export function TrafficLight({ x, y, s = 1, state = "red" }: { x: number; y: number; s?: number; state?: "red" | "green" | "cycle" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-60" width="6" height="60" fill="#6b7785" stroke={INK} strokeWidth="1.6" />
      <rect x="-14" y="-118" width="28" height="64" rx="8" fill="#33404f" stroke={INK} strokeWidth={SW} />
      <circle cx="0" cy="-104" r="8" fill={state === "green" ? "#5a3434" : "#ff4d4d"} className={state !== "green" ? "a-glow" : undefined} />
      <circle cx="0" cy="-86" r="8" fill="#6b5a2a" />
      <circle cx="0" cy="-68" r="8" fill={state === "green" ? "#4ee07a" : "#264a33"} className={state === "green" ? "a-glow" : undefined} />
    </g>
  );
}

export function Zebra({ x, y, w = 160 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={-w / 2} y={i * 8} width={w} height="4.5" fill="#fff" opacity="0.92" />
      ))}
    </g>
  );
}

export function Motorbike({ x, y, s = 1, riderSkin = SKIN[1] }: { x: number; y: number; s?: number; riderSkin?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="a-zoom">
        {/* motion lines */}
        <path d="M-78 -30 L-58 -30 M-84 -18 L-60 -18 M-74 -6 L-58 -6" stroke="#8fa3b8" strokeWidth="3" strokeLinecap="round" />
        <circle cx="-34" cy="-14" r="14" fill="#33404f" stroke={INK} strokeWidth={SW} />
        <circle cx="34" cy="-14" r="14" fill="#33404f" stroke={INK} strokeWidth={SW} />
        <circle cx="-34" cy="-14" r="5" fill="#c9d3dd" />
        <circle cx="34" cy="-14" r="5" fill="#c9d3dd" />
        <path d="M-40 -26 L-6 -40 L26 -40 L40 -22 L-30 -18Z" fill="#3f8fd6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M26 -40 L34 -56 L42 -56" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {/* rider */}
        <rect x="-14" y="-76" width="26" height="36" rx="10" fill="#f7a440" stroke={INK} strokeWidth={SW} />
        <path d="M10 -66 L36 -56" stroke={riderSkin} strokeWidth="8" strokeLinecap="round" />
        <circle cx="0" cy="-92" r="16" fill={riderSkin} stroke={INK} strokeWidth={SW} />
        <path d="M-17 -92 C-17 -114 17 -114 17 -92Z" fill="#e2463d" stroke={INK} strokeWidth={SW} />
        <rect x="2" y="-94" width="15" height="7" rx="3" fill="#bfe3fb" stroke={INK} strokeWidth="1.6" />
        <path d="M2 -82 Q8 -78 12 -82" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Car({ x, y, s = 1, color = "#f2c94c" }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-50 -16 L-46 -36 L-26 -38 L-14 -58 L24 -58 L38 -38 L50 -34 L52 -16Z" fill={color} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-10 -52 L20 -52 L30 -38 L-20 -38Z" fill="#bfe3fb" stroke={INK} strokeWidth="2" />
      <line x1="6" y1="-52" x2="6" y2="-38" stroke={INK} strokeWidth="2" />
      <circle cx="-28" cy="-14" r="11" fill="#33404f" stroke={INK} strokeWidth={SW} />
      <circle cx="30" cy="-14" r="11" fill="#33404f" stroke={INK} strokeWidth={SW} />
      <circle cx="48" cy="-30" r="3.4" fill="#fff6b0" />
    </g>
  );
}

export function Clock({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#fff" stroke={INK} strokeWidth={SW} />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x="-1.2" y={-r + 3} width="2.4" height="5" fill={INK} transform={`rotate(${a})`} />
      ))}
      <g className="a-tick">
        <rect x="-1.4" y={-r + 6} width="2.8" height={r - 6} rx="1.4" fill="#e2463d" />
      </g>
      <rect x="-2" y="-11" width="4" height="12" rx="2" fill={INK} transform="rotate(120)" />
      <circle r="3" fill={INK} />
    </g>
  );
}

export function Bell({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="a-ring">
        <path d="M-12 6 C-12 -10 -8 -16 0 -16 C8 -16 12 -10 12 6Z" fill={GOLD} stroke={INK} strokeWidth="2" />
        <rect x="-15" y="4" width="30" height="5" rx="2.5" fill={GOLD} stroke={INK} strokeWidth="2" />
        <circle cy="12" r="3" fill={INK} />
      </g>
      <path d="M-20 -12 q-6 6 0 12 M20 -12 q6 6 0 12" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" className="a-twinkle" />
    </g>
  );
}

export function Sofa({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-80" y="-70" width="160" height="50" rx="16" fill="#8fb8e8" stroke={INK} strokeWidth={SW} />
      <rect x="-90" y="-36" width="180" height="32" rx="12" fill="#a9c9ef" stroke={INK} strokeWidth={SW} />
      <rect x="-96" y="-56" width="22" height="52" rx="10" fill="#8fb8e8" stroke={INK} strokeWidth={SW} />
      <rect x="74" y="-56" width="22" height="52" rx="10" fill="#8fb8e8" stroke={INK} strokeWidth={SW} />
      <rect x="-80" y="-4" width="8" height="8" fill={INK} />
      <rect x="72" y="-4" width="8" height="8" fill={INK} />
    </g>
  );
}

export function GamePad({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-16" y="-8" width="32" height="16" rx="8" fill="#4a4a6a" stroke={INK} strokeWidth="2" />
      <circle cx="8" cy="-1" r="2.4" fill="#ff6b6b" />
      <circle cx="12" cy="3" r="2.4" fill="#4ee07a" />
      <path d="M-11 0 L-5 0 M-8 -3 L-8 3" stroke="#fff" strokeWidth="2" />
    </g>
  );
}

export function Vase({ x, y, broken = false }: { x: number; y: number; broken?: boolean }) {
  return broken ? (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-18 0 L-12 -16 L-4 -10 L-6 0Z" fill="#6fb6e8" stroke={INK} strokeWidth="2" />
      <path d="M2 0 L6 -14 L16 -12 L20 0Z" fill="#6fb6e8" stroke={INK} strokeWidth="2" />
      <path d="M-30 0 L-26 -6 L-20 -2Z" fill="#6fb6e8" stroke={INK} strokeWidth="2" />
      <path d="M-4 -14 l2 -8 l4 4" fill="none" stroke={INK} strokeWidth="1.6" />
    </g>
  ) : (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-12 0 C-22 -16 -14 -30 -6 -34 L6 -34 C14 -30 22 -16 12 0Z" fill="#6fb6e8" stroke={INK} strokeWidth={SW} />
    </g>
  );
}

export function Scales({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-26" y="-6" width="52" height="8" rx="4" fill="#c98a52" stroke={INK} strokeWidth={SW} />
      <rect x="-4" y="-92" width="8" height="88" fill="#d9a35f" stroke={INK} strokeWidth={SW} />
      <circle cx="0" cy="-96" r="7" fill={GOLD} stroke={INK} strokeWidth={SW} />
      <g transform="translate(0 -86)">
        <g className="a-tilt">
          <rect x="-58" y="-3" width="116" height="6" rx="3" fill="#d9a35f" stroke={INK} strokeWidth="2" />
          {[-52, 52].map((px) => (
            <g key={px} transform={`translate(${px} 0)`}>
              <path d="M0 0 L-14 30 M0 0 L14 30" stroke={INK} strokeWidth="1.6" />
              <path d="M-20 30 Q0 44 20 30Z" fill={GOLD} stroke={INK} strokeWidth="2" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}

export function Medal({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-22 -70 L-6 -30 L6 -30 L-8 -70Z" fill="#e2463d" stroke={INK} strokeWidth="2" />
      <path d="M22 -70 L6 -30 L-6 -30 L8 -70Z" fill="#1769a6" stroke={INK} strokeWidth="2" />
      <g transform="translate(0 0)">
        <g className="a-swing">
          <circle r="30" fill={GOLD} stroke={INK} strokeWidth={SW} />
          <circle r="22" fill="#ffd96a" stroke="#d9a520" strokeWidth="2" />
          <path d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4Z" fill="#fff4c2" stroke="#c99316" strokeWidth="1.6" />
        </g>
      </g>
    </g>
  );
}

export function Confetti() {
  const bits = [
    [40, 40, "#ff6b81"],
    [90, 24, "#4f9be0"],
    [150, 50, "#f6c343"],
    [250, 30, "#3aa565"],
    [320, 46, "#ff9f43"],
    [370, 22, "#a06cd5"],
    [200, 16, "#ff6b81"],
    [60, 90, "#3aa565"],
    [350, 96, "#4f9be0"],
  ] as const;
  return (
    <g>
      {bits.map(([cx, cy, c], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <rect
            className="a-fall"
            style={{ animationDelay: `${(i % 5) * 0.5}s` }}
            x="-3"
            y="-6"
            width="6"
            height="12"
            rx="2"
            fill={c}
            transform={`rotate(${i * 37})`}
          />
        </g>
      ))}
    </g>
  );
}

export function Curtain() {
  return (
    <g>
      <rect x="0" y="0" width="400" height="20" fill="#b8323a" stroke={INK} strokeWidth="2" />
      <path d="M0 0 L70 0 C60 80 40 160 50 300 L0 300Z" fill="#d9434c" stroke={INK} strokeWidth={SW} />
      <path d="M400 0 L330 0 C340 80 360 160 350 300 L400 300Z" fill="#d9434c" stroke={INK} strokeWidth={SW} />
      <path d="M24 0 C20 100 14 200 20 300 M376 0 C380 100 386 200 380 300" stroke="#b8323a" strokeWidth="4" fill="none" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${i * 40} 20 q20 18 40 0`} fill="#d9434c" stroke={INK} strokeWidth="2" />
      ))}
    </g>
  );
}

export function House({ x, y, s = 1, color = "#ffd9a8", roof = "#e2574c" }: { x: number; y: number; s?: number; color?: string; roof?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-36" y="-52" width="72" height="52" rx="4" fill={color} stroke={INK} strokeWidth={SW} />
      <path d="M-46 -50 L0 -84 L46 -50Z" fill={roof} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <rect x="-10" y="-30" width="20" height="30" rx="3" fill="#a8744a" stroke={INK} strokeWidth="2" />
      <rect x="-30" y="-42" width="14" height="12" rx="2" fill="#bfe3fb" stroke={INK} strokeWidth="2" />
      <rect x="16" y="-42" width="14" height="12" rx="2" fill="#bfe3fb" stroke={INK} strokeWidth="2" />
    </g>
  );
}

export function Magnifier({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="6" width="6" height="22" rx="3" fill="#7a4f2b" stroke={INK} strokeWidth="2" transform="rotate(-35)" />
      <circle r="14" fill="#d9f0ff" stroke={INK} strokeWidth="3" opacity="0.95" />
      <path className="a-glint" d="M-8 -4 Q-6 -9 -1 -10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function MotionLines({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <g className="a-dash">
        <path d="M0 0 L-22 0 M4 12 L-16 12 M0 24 L-24 24" stroke="#8fa3b8" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Scribble({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="a-shake">
        <path
          d="M-14 0 C-10 -12 4 -12 2 -2 C0 8 -12 6 -8 -4 C-4 -14 14 -10 12 2 C10 10 -2 10 0 0"
          fill="none"
          stroke="#e0574f"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

/** Grawlix text for "kasar" speech without writing any real rude word. */
export function Grawlix({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <text x={x} y={y + 6} textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="18" fill="#e0574f">
      #@%!
    </text>
  );
}

export function Dots({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-12, 0, 12].map((dx, i) => (
        <circle key={dx} cx={dx} cy="0" r="3.6" fill={INK} className="a-dot" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </g>
  );
}
