/**
 * Soft decorative backdrop behind every page: pale sky, drifting clouds,
 * faint stars and gentle hills. Purely decorative (aria-hidden) and fixed,
 * so content always sits on calm, readable white cards.
 */
export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="backdrop__svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <linearGradient id="bd-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dff0fd" />
            <stop offset="0.55" stopColor="#eef7fd" />
            <stop offset="1" stopColor="#fff6ea" />
          </linearGradient>
          <pattern id="bd-dots" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="2" fill="#bcdcf3" opacity="0.55" />
            <circle cx="28" cy="28" r="1.6" fill="#f8cfa0" opacity="0.5" />
          </pattern>
        </defs>
        <rect width="1440" height="900" fill="url(#bd-sky)" />
        <rect width="1440" height="900" fill="url(#bd-dots)" />

        <g transform="translate(1300 110)">
          <g className="a-spin-slow">
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x="-4" y="-92" width="8" height="26" rx="4" fill="#ffd98a" opacity="0.7" transform={`rotate(${i * 30})`} />
            ))}
          </g>
          <circle r="52" fill="#ffe3a3" opacity="0.9" />
        </g>

        <g className="a-drift">
          <BackdropCloud x={180} y={130} s={1.1} />
          <BackdropCloud x={760} y={80} s={0.8} />
        </g>
        <g className="a-drift a-drift--slow">
          <BackdropCloud x={1040} y={260} s={0.9} />
          <BackdropCloud x={420} y={330} s={0.6} />
        </g>

        {[
          [90, 420],
          [640, 210],
          [1180, 420],
          [960, 150],
          [300, 560],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path
              className="a-twinkle"
              style={{ animationDelay: `${i * 0.7}s` }}
              d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3Z"
              fill={i % 2 ? "#f8b46a" : "#8cc4ec"}
              opacity="0.7"
            />
          </g>
        ))}

        <path d="M0 790 C240 720 420 760 640 800 C860 840 1080 730 1440 770 L1440 900 L0 900Z" fill="#d8efd8" opacity="0.75" />
        <path d="M0 840 C300 800 520 850 760 860 C1000 870 1200 810 1440 830 L1440 900 L0 900Z" fill="#c4e6c6" opacity="0.7" />
      </svg>
    </div>
  );
}

function BackdropCloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity="0.9">
      <ellipse cx="0" cy="0" rx="70" ry="26" fill="#ffffff" />
      <circle cx="-26" cy="-14" r="28" fill="#ffffff" />
      <circle cx="18" cy="-22" r="34" fill="#ffffff" />
    </g>
  );
}
