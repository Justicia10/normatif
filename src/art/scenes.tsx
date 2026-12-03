/**
 * All NORMATIF illustrations, drawn with the kit in ./kit.tsx.
 * Each scene uses a 400 × 300 canvas. The catalogue (./catalog.ts) holds the
 * spoken/alt description for each id.
 */
import type { ReactElement } from "react";
import {
  Bell,
  Bin,
  Board,
  Book,
  Bubble,
  Bush,
  Car,
  Clock,
  Cloud,
  Confetti,
  Counter,
  Curtain,
  Dots,
  Flag,
  Floor,
  Flower,
  GamePad,
  Grawlix,
  Ground,
  HAIR,
  Heart,
  House,
  INK,
  Kid,
  Litter,
  Magnifier,
  Medal,
  Motorbike,
  MotionLines,
  QuestionMark,
  Scales,
  School,
  Scribble,
  SignBoard,
  SKIN,
  Sky,
  Sofa,
  Sparkle,
  ThoughtBubble,
  TrafficLight,
  Tree,
  Vase,
  Wall,
  Zebra,
} from "./kit";

/* ---------- shared backgrounds ---------- */

function Outdoor({ ground = "#9fd69a" }: { ground?: string }) {
  return (
    <>
      <Sky />
      <Cloud x={70} y={46} s={0.9} />
      <Cloud x={300} y={34} s={0.7} slow />
      <Ground y={236} color={ground} />
    </>
  );
}

function Canteen() {
  return (
    <>
      <Wall color="#fff1db" y={210} />
      <rect x="0" y="0" width="400" height="16" fill="#ffd9a8" />
      <SignBoard x={300} y={44} text="KANTIN" />
      <Floor y={210} />
      <Counter x={350} y={250} w={120} />
    </>
  );
}

function Home() {
  return (
    <>
      <Wall color="#eaf4ff" y={214} />
      <rect x="28" y="40" width="70" height="56" rx="6" fill="#bfe3fb" stroke={INK} strokeWidth="2.4" />
      <line x1="63" y1="40" x2="63" y2="96" stroke={INK} strokeWidth="2" />
      <rect x="300" y="44" width="64" height="44" rx="4" fill="#ffe3a3" stroke={INK} strokeWidth="2.4" />
      <path d="M314 78 L326 62 L336 72 L344 64 L354 78Z" fill="#6cc070" />
      <Floor y={214} color="#f6e2c4" line="#e9cfa6" />
    </>
  );
}

/* ---------- scenes ---------- */

const Cover = () => (
  <g>
    <Outdoor />
    <School x={200} y={210} s={0.95} />
    <Flag x={330} y={212} h={110} />
    <Tree x={40} y={240} s={0.9} />
    <Bush x={360} y={244} s={0.8} />
    <Flower x={22} y={262} />
    <Flower x={380} y={270} color="#ffd35c" />
    <Kid x={95} y={282} s={0.78} pose="wave" expression="grin" hair="spiky" />
    <Kid x={160} y={284} s={0.75} pose="hold" hair="hijab" expression="smile" bottom="skirt" delay={0.3} handItem={<Book x={0} y={-6} s={0.35} label="NORMA" />} />
    <Kid x={240} y={284} s={0.75} pose="cheer" hair="ponytail" hairColor={HAIR[1]} bottom="skirt" skin={SKIN[1]} expression="grin" delay={0.6} />
    <Kid x={305} y={282} s={0.78} pose="raise" hair="short" skin={SKIN[2]} expression="smile" delay={0.9} />
    <Sparkle x={60} y={120} delay={0.2} />
    <Sparkle x={350} y={140} s={0.8} delay={1} />
  </g>
);

const Guide = () => (
  <g>
    <Sky from="#d6ecfb" to="#f6fbff" />
    <Cloud x={330} y={40} s={0.7} />
    <Ground y={244} color="#b7e2b0" />
    <Board x={250} y={140} w={150} h={110} title="Ayo Belajar!" lines={4} />
    <Kid x={110} y={288} s={0.86} hair="hijab" hijabColor="#ffffff" bottom="skirt" pose="point" expression="grin" />
    <Sparkle x={330} y={70} />
    <Sparkle x={170} y={60} s={0.7} delay={0.8} />
  </g>
);

const Detective = () => (
  <g>
    <Sky from="#cfe6fa" to="#eef7ff" />
    <rect x="250" y="40" width="120" height="90" rx="8" fill="#e9d2b0" stroke={INK} strokeWidth="2.4" />
    <rect x="262" y="52" width="34" height="26" fill="#fff" transform="rotate(-6 279 65)" stroke={INK} strokeWidth="1.6" />
    <rect x="316" y="60" width="38" height="30" fill="#fff6c2" transform="rotate(5 335 75)" stroke={INK} strokeWidth="1.6" />
    <path d="M279 70 L335 80" stroke="#e0574f" strokeWidth="2" strokeDasharray="4 3" />
    <Ground y={248} color="#cfe7c8" />
    <Kid x={150} y={290} s={0.92} hat="detective" hair="short" pose="point" expression="smirk" handItem={<Magnifier s={1.1} />} />
    <QuestionMark x={300} y={190} delay={0.2} />
    <QuestionMark x={340} y={226} s={0.7} color="#dd6b12" delay={0.9} />
    <QuestionMark x={60} y={110} s={0.8} delay={1.4} />
  </g>
);

const RoleplayKids = () => (
  <g>
    <rect width="400" height="300" fill="#fdecd2" />
    <rect x="0" y="230" width="400" height="70" fill="#c98a52" />
    <rect x="0" y="226" width="400" height="8" fill="#a8744a" />
    <Curtain />
    <Kid x={150} y={262} s={0.78} pose="stop" expression="surprised" hair="ponytail" bottom="skirt" skin={SKIN[1]} />
    <Kid x={250} y={262} s={0.78} pose="open" expression="grin" hair="spiky" flip delay={0.4} />
    <Bubble x={120} y={70} w={54} h={34}>
      <Dots />
    </Bubble>
    <Bubble x={280} y={70} w={54} h={34} tail="right">
      <Heart x={0} y={2} s={0.8} />
    </Bubble>
    <Sparkle x={200} y={50} />
  </g>
);

const QuizKids = () => (
  <g>
    <Sky from="#d9ecfb" to="#fff8ec" />
    <Board x={200} y={92} w={170} h={92} title="KUIS" lines={3} ticks={false} />
    <Floor y={230} color="#f6e2c4" line="#e9cfa6" />
    <Kid x={110} y={290} s={0.78} pose="raise" hair="short" expression="grin" />
    <Kid x={200} y={292} s={0.78} pose="think" hair="hijab" bottom="skirt" expression="worried" delay={0.4} />
    <Kid x={290} y={290} s={0.78} pose="raise" hair="ponytail" bottom="skirt" skin={SKIN[2]} expression="smile" flip delay={0.8} />
    <QuestionMark x={240} y={150} s={0.8} delay={0.3} />
    <QuestionMark x={60} y={170} s={0.7} color="#dd6b12" delay={1} />
    <Sparkle x={345} y={160} />
  </g>
);

const Celebrate = () => (
  <g>
    <Sky from="#fff1d6" to="#fffaf0" />
    <Confetti />
    <Ground y={248} color="#bfe5b6" />
    <Medal x={200} y={150} s={1.1} />
    <Kid x={95} y={290} s={0.83} pose="cheer" hair="spiky" expression="grin" />
    <Kid x={305} y={290} s={0.83} pose="cheer" hair="hijab" bottom="skirt" expression="grin" flip delay={0.4} />
    <Sparkle x={150} y={90} delay={0.2} />
    <Sparkle x={255} y={80} s={0.9} delay={0.9} />
  </g>
);

const Trophy = () => (
  <g>
    <rect width="400" height="300" fill="#fff4dc" />
    <Confetti />
    <Medal x={200} y={180} s={1.6} />
    <Sparkle x={110} y={120} />
    <Sparkle x={300} y={110} delay={0.7} />
  </g>
);

/* Bab 1 */

const Orderly = () => (
  <g>
    <Canteen />
    <Kid x={250} y={262} s={0.69} pose="hold" hair="short" expression="smile" />
    <Kid x={190} y={266} s={0.69} pose="down" hair="hijab" bottom="skirt" expression="smile" delay={0.3} />
    <Kid x={130} y={268} s={0.69} pose="down" hair="ponytail" bottom="skirt" skin={SKIN[1]} expression="calm" delay={0.6} />
    <Kid x={70} y={270} s={0.69} pose="down" hair="spiky" skin={SKIN[2]} expression="smile" delay={0.9} />
    <Sparkle x={110} y={40} s={0.7} />
  </g>
);

const TrashScene = () => (
  <g>
    <Wall color="#eef7ea" y={222} />
    <Floor y={222} color="#f6e2c4" line="#e9cfa6" />
    <SignBoard x={110} y={58} text="BERSIH" color="#2e8b57" />
    <Bush x={350} y={226} s={0.8} />
    <Bin x={250} y={270} />
    <Kid x={170} y={282} s={0.7} pose="point" hair="hijab" bottom="skirt" expression="grin" />
    <g transform="translate(236 200)">
      <g className="a-drop">
        <path d="M-7 0 L-2 -8 L7 -6 L9 2Z" fill="#f2f2f2" stroke={INK} strokeWidth="2" />
      </g>
    </g>
    <Sparkle x={290} y={150} delay={0.3} />
    <Sparkle x={60} y={150} s={0.7} delay={0.9} />
  </g>
);

const Chaos = () => (
  <g>
    <Canteen />
    <Kid x={250} y={264} s={0.69} pose="cheer" hair="spiky" expression="shout" />
    <Kid x={185} y={266} s={0.69} pose="open" hair="short" skin={SKIN[1]} expression="angry" flip delay={0.2} />
    <Kid x={125} y={268} s={0.69} pose="stop" hair="hijab" bottom="skirt" expression="worried" delay={0.4} />
    <Kid x={62} y={270} s={0.69} pose="hips" hair="ponytail" bottom="skirt" expression="angry" delay={0.6} />
    <Scribble x={220} y={92} s={1.2} />
    <Scribble x={120} y={110} />
    <Bubble x={300} y={130} w={48} h={30} jagged tail="none">
      <text x="0" y="6" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="18" fill="#e0574f">
        !!
      </text>
    </Bubble>
  </g>
);

const Rules = () => (
  <g>
    <Wall color="#fdf1dc" y={214} />
    <rect x="0" y="150" width="400" height="64" fill="#f6d9a8" />
    <Floor y={214} color="#e9eef3" line="#d3dce5" />
    <SignBoard x={200} y={50} text="PATUHI ATURAN" color="#dd6b12" />
    <rect x="336" y="70" width="52" height="144" rx="4" fill="#a8744a" stroke={INK} strokeWidth="2.4" />
    <Kid x={70} y={280} s={0.72} pose="stop" hair="ponytail" bottom="skirt" expression="surprised" />
    <Kid x={290} y={286} s={0.7} pose="pray" hair="short" skin={SKIN[2]} expression="surprised" flip delay={0.3} />
    <g transform="translate(180 288)">
      <g className="a-run">
        <Kid x={0} y={0} s={0.83} pose="cheer" hair="spiky" expression="grin" bob={false} />
      </g>
    </g>
    <MotionLines x={126} y={180} />
  </g>
);

/* Bab 2 — the four norms */

const NormAgama = () => (
  <g>
    <Sky from="#e6dcfb" to="#fbf7ff" />
    <g transform="translate(200 150)">
      <circle r="90" fill="#fff6c9" opacity="0.7" className="a-pulse" />
    </g>
    <Ground y={240} color="#d5ecd0" />
    <Kid x={200} y={276} s={0.74} pose="pray" hair="short" expression="calm" />
    <Sparkle x={120} y={80} delay={0.2} />
    <Sparkle x={290} y={70} s={0.9} delay={0.8} />
    <Sparkle x={320} y={150} s={0.6} delay={1.3} />
    <Heart x={110} y={170} s={0.9} />
  </g>
);

const NormKesusilaan = () => (
  <g>
    <Sky from="#ffe0e6" to="#fff8f9" />
    <Ground y={240} color="#d8eed2" />
    <Kid x={170} y={280} s={0.74} pose="cross" hair="long" bottom="skirt" expression="smile" />
    <Heart x={170} y={214} s={0.75} />
    <ThoughtBubble x={300} y={96} w={84} h={52}>
      <Heart x={0} y={4} s={1} />
    </ThoughtBubble>
    <Sparkle x={70} y={80} delay={0.4} />
  </g>
);

const NormKesopanan = () => (
  <g>
    <Home />
    <Kid x={270} y={284} s={0.84} adult hair="bun" bottom="longskirt" bottomColor="#5b8fd0" shirt="#ffe0a3" school={false} pose="open" expression="smile" flip />
    <Kid x={150} y={286} s={0.83} hair="short" pose="hold" expression="smile" delay={0.3} />
    <Heart x={210} y={120} s={1} />
    <Sparkle x={160} y={70} delay={0.6} />
  </g>
);

const NormHukum = () => (
  <g>
    <Sky from="#d7ebfb" to="#f3f9ff" />
    <Ground y={238} color="#c2c9d2" path="M0 238 L400 238 L400 300 L0 300Z" />
    <Zebra x={280} y={250} w={170} />
    <TrafficLight x={70} y={248} state="cycle" />
    <Scales x={200} y={232} s={1.1} />
    <Book x={318} y={196} s={1.2} color="#e2463d" label="UU" />
  </g>
);

/* Bab 2 — detective cases */

const CaseIbadah = () => (
  <g>
    <Home />
    <Clock x={330} y={66} />
    <Bell x={280} y={60} />
    <Sofa x={170} y={258} />
    <Kid x={170} y={262} s={0.78} pose="hold" hair="short" expression="grin" handItem={<GamePad x={-14} y={-6} />} />
    <ThoughtBubble x={300} y={150} w={70} h={40}>
      <Clock x={0} y={0} r={13} />
    </ThoughtBubble>
  </g>
);

const CaseJujur = () => (
  <g>
    <Home />
    <rect x="40" y="186" width="80" height="34" rx="4" fill="#c98a52" stroke={INK} strokeWidth="2.4" />
    <Vase x={80} y={248} broken />
    <Kid x={210} y={284} s={0.72} pose="behind" hair="spiky" expression="smirk" />
    <Kid x={330} y={286} s={0.8} adult hair="bun" bottom="longskirt" bottomColor="#7b6cc6" shirt="#ffd1dc" school={false} pose="hips" expression="worried" flip delay={0.4} />
    <Bubble x={150} y={84} w={66} h={38}>
      <QuestionMark x={0} y={11} s={0.8} color="#e0574f" />
    </Bubble>
  </g>
);

const CaseKasar = () => (
  <g>
    <Home />
    <Kid x={140} y={282} s={0.72} pose="point" hair="short" expression="shout" />
    <Kid x={300} y={286} s={0.84} adult hair="bun" bottom="longskirt" bottomColor="#5b8fd0" shirt="#ffe0a3" school={false} pose="pray" expression="sad" flip delay={0.3} />
    <Bubble x={170} y={70} w={86} h={44} jagged tail="none">
      <Grawlix />
    </Bubble>
    <Scribble x={240} y={130} />
  </g>
);

const CaseLalulintas = () => (
  <g>
    <Sky />
    <Cloud x={80} y={40} s={0.8} />
    <rect x="0" y="180" width="400" height="120" fill="#9aa5b1" />
    <rect x="0" y="176" width="400" height="8" fill="#d9dee4" />
    <Zebra x={200} y={210} w={110} />
    <rect x="0" y="262" width="400" height="4" fill="#fff" opacity="0.6" strokeDasharray="20 16" />
    <TrafficLight x={60} y={196} state="red" />
    <Car x={330} y={276} color="#f2c94c" />
    <Motorbike x={200} y={278} s={0.8} />
  </g>
);

/* Bab 3 — story panels (canteen queue) */

type QueueOptions = {
  focus: 1 | 2 | 3 | 4;
};

function QueueScene({ focus }: QueueOptions) {
  const queueLooks = focus === 4 ? "smile" : "worried";
  return (
    <g>
      <Canteen />
      {/* the queue */}
      <Kid x={250} y={278} s={0.58} pose="down" hair="short" skin={SKIN[1]} expression={focus === 4 ? "smile" : "neutral"} />
      <Kid
        x={194}
        y={280}
        s={0.6}
        pose={focus === 2 ? "stop" : "down"}
        hair="ponytail"
        bottom="skirt"
        expression={focus === 2 ? "angry" : queueLooks}
        flip={focus === 2}
        delay={0.3}
      />
      <Kid x={138} y={282} s={0.58} pose="down" hair="long" bottom="skirt" skin={SKIN[2]} expression={queueLooks} delay={0.6} />

      {/* the queue-jumper */}
      {focus === 4 ? (
        <Kid x={86} y={284} s={0.58} pose="down" hair="spiky" expression="smile" delay={0.2} />
      ) : (
        <>
          <Kid x={302} y={276} s={0.6} pose="wave" hair="spiky" expression={focus === 1 ? "grin" : "surprised"} />
          {focus === 1 && <MotionLines x={262} y={200} />}
        </>
      )}

      {/* the bystander */}
      <Kid
        x={36}
        y={286}
        s={0.56}
        pose={focus === 3 ? "think" : "down"}
        hair="short"
        skin={SKIN[3]}
        expression={focus === 3 ? "worried" : focus === 4 ? "smile" : "neutral"}
        delay={0.5}
      />

      {/* the class leader */}
      {focus === 4 && <Kid x={340} y={288} s={0.62} pose="open" hair="hijab" bottom="skirt" sash expression="grin" flip />}

      {focus === 1 && (
        <Bubble x={318} y={96} w={60} h={38} tail="left">
          <text x="0" y="7" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="20" fill="#dd6b12">
            !
          </text>
        </Bubble>
      )}
      {focus === 2 && (
        <Bubble x={180} y={84} w={70} h={40} tail="right" jagged>
          <text x="0" y="7" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="20" fill="#e0574f">
            Hei!
          </text>
        </Bubble>
      )}
      {focus === 3 && (
        <ThoughtBubble x={80} y={100} w={70} h={42}>
          <Dots />
        </ThoughtBubble>
      )}
      {focus === 4 && (
        <>
          <Bubble x={300} y={74} w={72} h={42} tail="right">
            <Heart x={0} y={3} s={0.9} />
          </Bubble>
          <Sparkle x={160} y={120} delay={0.3} />
          <Sparkle x={70} y={150} s={0.7} delay={0.9} />
        </>
      )}
    </g>
  );
}

/* Bab 3 — role portraits */

function Portrait({ children, bg }: { children: ReactElement; bg: string }) {
  return (
    <g>
      <rect width="400" height="300" fill={bg} />
      <circle cx="200" cy="190" r="120" fill="#fff" opacity="0.55" />
      {children}
    </g>
  );
}

const Role1 = () => (
  <Portrait bg="#ffe6cf">
    <g>
      <Kid x={200} y={300} s={1.05} pose="cross" hair="spiky" expression="smirk" />
      <MotionLines x={110} y={150} />
    </g>
  </Portrait>
);

const Role2 = () => (
  <Portrait bg="#ffe0e6">
    <g>
      <Kid x={200} y={300} s={1.05} pose="stop" hair="ponytail" bottom="skirt" expression="angry" />
      <Bubble x={320} y={70} w={66} h={38} tail="left" jagged>
        <text x="0" y="7" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="900" fontSize="18" fill="#e0574f">
          Hei!
        </text>
      </Bubble>
    </g>
  </Portrait>
);

const Role3 = () => (
  <Portrait bg="#e3efe0">
    <g>
      <Kid x={200} y={300} s={1.05} pose="think" hair="short" skin={SKIN[3]} expression="worried" />
      <ThoughtBubble x={320} y={70} w={70} h={42}>
        <Dots />
      </ThoughtBubble>
    </g>
  </Portrait>
);

const Role4 = () => (
  <Portrait bg="#dcecfb">
    <g>
      <Kid x={200} y={300} s={1.05} pose="open" hair="hijab" bottom="skirt" sash expression="grin" />
      <Heart x={330} y={70} s={1.2} />
      <Sparkle x={80} y={70} />
    </g>
  </Portrait>
);

/* Bab 4 — quiz pictures */

const Q1 = () => (
  <g>
    <Outdoor />
    <School x={230} y={196} s={0.55} label={false} />
    <Bin x={360} y={266} />
    <Litter x={120} y={270} s={0.9} />
    <Kid x={70} y={282} s={0.75} pose="point" hair="spiky" expression="neutral" />
    <Kid x={200} y={284} s={0.78} pose="open" hair="hijab" bottom="skirt" expression="smile" flip delay={0.3} />
    <Bubble x={250} y={96} w={60} h={36} tail="left">
      <Heart x={0} y={3} s={0.8} />
    </Bubble>
  </g>
);

const Q2 = () => (
  <g>
    <Sky from="#e3f1fc" to="#fff" />
    <Book x={140} y={170} s={2.1} color="#1769a6" label="NORMA" />
    <Board x={290} y={150} w={120} h={110} lines={5} />
    <Sparkle x={70} y={70} />
    <Sparkle x={220} y={50} s={0.7} delay={0.6} />
  </g>
);

const Q3 = () => (
  <g>
    <Outdoor />
    <House x={90} y={226} s={0.9} />
    <House x={320} y={226} s={0.9} color="#d4ecff" roof="#4f86c6" />
    <Tree x={205} y={226} s={0.7} />
    <Kid x={120} y={290} s={0.69} pose="open" hair="short" expression="grin" />
    <Kid x={180} y={292} s={0.69} pose="open" hair="hijab" bottom="skirt" expression="grin" delay={0.3} />
    <Kid x={240} y={292} s={0.69} pose="open" hair="ponytail" bottom="skirt" skin={SKIN[1]} expression="grin" delay={0.6} />
    <Kid x={300} y={290} s={0.69} pose="open" hair="spiky" skin={SKIN[2]} expression="grin" delay={0.9} />
    <Heart x={200} y={110} s={1} />
  </g>
);

const Q4 = () => (
  <g>
    <Wall color="#eef6ee" y={222} />
    <Floor y={222} color="#f6e2c4" line="#e9cfa6" />
    <rect x="40" y="40" width="130" height="80" rx="6" fill="#2f5d50" stroke={INK} strokeWidth="3" />
    <path d="M60 70 L120 70 M60 90 L140 90" stroke="#e9f5ef" strokeWidth="3" strokeLinecap="round" />
    <Kid x={280} y={290} s={0.84} adult hair="short" hairColor={HAIR[2]} bottom="pants" bottomColor="#33506e" shirt="#b9d8f2" school={false} pose="open" expression="smile" flip />
    <Kid x={150} y={288} s={0.83} pose="pray" hair="ponytail" bottom="skirt" expression="smile" delay={0.3} />
    <Bubble x={190} y={150} w={60} h={34} tail="left">
      <Heart x={0} y={3} s={0.8} />
    </Bubble>
  </g>
);

const Q5 = () => (
  <g>
    <Outdoor ground="#b9d9a8" />
    <Kid x={140} y={284} s={0.85} pose="point" hair="spiky" expression="shout" />
    <Kid x={260} y={284} s={0.85} pose="hips" hair="short" skin={SKIN[2]} expression="angry" flip delay={0.2} />
    <Scribble x={200} y={120} s={1.4} />
    <Litter x={330} y={270} />
  </g>
);

const MenuGuide = () => (
  <g>
    <Sky from="#d6ecfb" to="#f6fbff" />
    <Cloud x={90} y={50} s={0.8} />
    <Ground y={240} color="#b7e2b0" />
    <Book x={290} y={190} s={1.4} color="#dd6b12" label="NORMATIF" />
    <Kid x={160} y={290} s={0.9} pose="wave" hair="short" expression="grin" />
    <Sparkle x={300} y={90} />
    <Sparkle x={350} y={130} s={0.7} delay={0.7} />
    <Flower x={60} y={266} />
  </g>
);

export const scenes = {
  cover: Cover,
  guide: Guide,
  "menu-guide": MenuGuide,
  detective: Detective,
  "roleplay-kids": RoleplayKids,
  "quiz-kids": QuizKids,
  celebrate: Celebrate,
  trophy: Trophy,
  "b1-orderly": Orderly,
  "b1-trash": TrashScene,
  "b1-chaos": Chaos,
  "b1-rules": Rules,
  "norm-agama": NormAgama,
  "norm-kesusilaan": NormKesusilaan,
  "norm-kesopanan": NormKesopanan,
  "norm-hukum": NormHukum,
  "case-ibadah": CaseIbadah,
  "case-jujur": CaseJujur,
  "case-kasar": CaseKasar,
  "case-lalulintas": CaseLalulintas,
  "comic-1": () => <QueueScene focus={1} />,
  "comic-2": () => <QueueScene focus={2} />,
  "comic-3": () => <QueueScene focus={3} />,
  "comic-4": () => <QueueScene focus={4} />,
  "role-1": Role1,
  "role-2": Role2,
  "role-3": Role3,
  "role-4": Role4,
  q1: Q1,
  q2: Q2,
  q3: Q3,
  q4: Q4,
  q5: Q5,
} satisfies Record<string, () => ReactElement>;

export type ArtId = keyof typeof scenes;

