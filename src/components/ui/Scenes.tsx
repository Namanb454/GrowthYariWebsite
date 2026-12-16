/**
 * Moving illustrations. Every scene is drawn in SVG and animated with the CSS classes in globals.css
 * (.anim-*, .sway, .ring, .shuffle, .flip, .steam, .spin). Reduced-motion users get the still drawing.
 * No painted or stock images are used anywhere on the site.
 */

type Props = { className?: string; id?: string };

/* ---------- Hero and closing: a morning field with rolling hills ---------- */

const rows: { x: number; y: number; d: number }[] = [];
for (let row = 0; row < 7; row++) {
  const y = 548 + row * 30;
  for (let x = -20; x < 1640; x += 40) {
    rows.push({ x: x + (row % 2) * 20, y, d: Number((((x * 0.017) + row * 0.41) % 4).toFixed(2)) });
  }
}

export function Meadow({ className, id = "md" }: Props) {
  return (
    <svg viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8c7de" />
          <stop offset="0.55" stopColor="#f5e0c6" />
          <stop offset="1" stopColor="#f5e0c6" />
        </linearGradient>
        <linearGradient id={`${id}-field`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7c64f" />
          <stop offset="1" stopColor="#c59f2c" />
        </linearGradient>
        <radialGradient id={`${id}-sun`}>
          <stop offset="0" stopColor="#fff5cf" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff5cf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="800" fill={`url(#${id}-sky)`} />
      <circle cx="1140" cy="320" r="300" fill={`url(#${id}-sun)`} className="anim-breathe" />
      <circle cx="1140" cy="320" r="58" fill="#fff4cc" />

      <g className="anim-drift-slow">
        <Cloud x={180} y={190} s={1} />
        <Cloud x={760} y={130} s={0.8} />
      </g>
      <g className="anim-drift-fast">
        <Cloud x={980} y={250} s={0.6} />
      </g>

      <path d="M0 440 C200 350 380 390 560 340 C760 280 980 370 1180 320 C1360 275 1500 330 1600 310 L1600 560 L0 560Z" fill="#9db5b2" opacity="0.8" className="anim-drift-slow" />
      <path d="M0 490 C260 420 470 470 700 420 C940 370 1130 450 1600 400 L1600 600 L0 600Z" fill="#6f8f8a" />

      <rect x="0" y="520" width="1600" height="280" fill={`url(#${id}-field)`} />
      {rows.map((r, i) => (
        <g key={i} className="sway" style={{ animationDelay: `${r.d}s` }}>
          <path d={`M${r.x} ${r.y} v-22 M${r.x + 5} ${r.y} v-28 M${r.x + 10} ${r.y} v-20`} stroke="#b08422" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx={r.x + 5} cy={r.y - 32} r="4" fill="#fbe36a" />
        </g>
      ))}

      <Banyan x={250} y={520} />

      <g className="anim-fly">
        <Bird x={0} y={230} />
        <Bird x={40} y={205} s={0.7} />
      </g>
    </svg>
  );
}

function Cloud({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fffaf2" opacity="0.92">
      <ellipse cx="0" cy="0" rx="120" ry="26" />
      <ellipse cx="-40" cy="-22" rx="60" ry="34" />
      <ellipse cx="30" cy="-30" rx="52" ry="40" />
    </g>
  );
}

function Banyan({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 9} y={y - 170} width="18" height="170" fill="#5b4a3a" />
      <ellipse cx={x} cy={y - 210} rx="150" ry="70" fill="#4f7a5a" />
      <ellipse cx={x - 70} cy={y - 180} rx="70" ry="44" fill="#5d8a64" />
      <ellipse cx={x + 80} cy={y - 180} rx="70" ry="44" fill="#5d8a64" />
      <path d={`M${x - 90} ${y - 180} v70 M${x + 90} ${y - 180} v60`} stroke="#4f7a5a" strokeWidth="5" />
    </g>
  );
}

function Bird({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0 q9 -9 18 0 q9 -9 18 0" fill="none" stroke="#3d4a4f" strokeWidth="2.4" strokeLinecap="round" />
  );
}

/* ---------- Problem: one scene per beat ---------- */

export function ResumeScene({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden>
      <rect width="400" height="300" fill="#f6f4ee" />
      <rect x="0" y="236" width="400" height="64" fill="#e6dccb" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} className="shuffle" style={{ animationDelay: `${i * 0.5}s` }}>
          <rect x={92 + i * 10} y={92 - i * 12} width="170" height="210" rx="6" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" transform={`rotate(${-4 + i * 2.5} ${177 + i * 10} ${197 - i * 12})`} />
          {[0, 1, 2, 3, 4].map((j) => (
            <rect key={j} x={112 + i * 10} y={120 - i * 12 + j * 22} width={j === 0 ? 90 : 130} height="6" rx="3" fill="#e7e3d8" transform={`rotate(${-4 + i * 2.5} ${177 + i * 10} ${197 - i * 12})`} />
          ))}
        </g>
      ))}
      <g transform="translate(300 200)">
        <path d="M0 40 h54 v10 a20 20 0 0 1 -20 20 h-14 a20 20 0 0 1 -20 -20z" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" />
        <path d="M54 46 q12 0 0 14 q-12 0 -12 -14" fill="none" stroke="#d9d4c7" strokeWidth="2" />
        <path d="M14 36 q-6 -10 0 -18 M26 36 q-6 -10 0 -18" fill="none" stroke="#b9b3a3" strokeWidth="2" strokeLinecap="round" className="steam" />
      </g>
    </svg>
  );
}

export function PhoneScene({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden>
      <rect width="400" height="300" fill="#eef2ef" />
      <circle cx="200" cy="150" r="70" fill="none" stroke="#c9b48a" strokeWidth="2" className="ring" />
      <circle cx="200" cy="150" r="70" fill="none" stroke="#c9b48a" strokeWidth="2" className="ring" style={{ animationDelay: "1s" }} />
      <rect x="160" y="96" width="80" height="128" rx="14" fill="#1f2a2a" />
      <rect x="168" y="112" width="64" height="92" rx="6" fill="#e8f3ee" />
      <rect x="176" y="126" width="48" height="6" rx="3" fill="#8fc7ad" />
      <rect x="176" y="140" width="36" height="6" rx="3" fill="#cfd8d3" />
      <g transform="translate(320 150)">
        <circle r="34" fill="#fff" stroke="#d9d4c7" strokeWidth="2" />
        <line x1="0" y1="0" x2="0" y2="-22" stroke="#111114" strokeWidth="3" strokeLinecap="round" className="spin" />
        <line x1="0" y1="0" x2="16" y2="0" stroke="#111114" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function CalendarScene({ className }: Props) {
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden>
      <rect width="400" height="300" fill="#f3efe4" />
      <rect x="110" y="60" width="180" height="180" rx="12" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" />
      <rect x="110" y="60" width="180" height="36" rx="12" fill="#6e56cf" opacity="0.85" />
      {Array.from({ length: 9 }).map((_, i) => (
        <rect key={i} x={126 + (i % 3) * 52} y={112 + Math.floor(i / 3) * 40} width="32" height="22" rx="4" fill="#eef0f2" />
      ))}
      <g className="flip">
        <rect x="290" y="60" width="90" height="180" rx="10" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" />
        <rect x="302" y="82" width="66" height="8" rx="4" fill="#f4d3b8" />
        <rect x="302" y="100" width="50" height="8" rx="4" fill="#e7e3d8" />
      </g>
      <path d="M40 260 q30 -20 60 0 t60 0" fill="none" stroke="#b9b3a3" strokeWidth="2" className="anim-fly" />
    </svg>
  );
}

/* ---------- Candidate: a call from a balcony ---------- */

export function CandidateScene({ className }: Props) {
  return (
    <svg viewBox="0 0 400 500" className={className} aria-hidden>
      <defs>
        <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c9a4" />
          <stop offset="1" stopColor="#f7e3cf" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#cs-sky)" />
      <circle cx="300" cy="150" r="60" fill="#fde7b8" className="anim-breathe" />
      <rect x="0" y="360" width="400" height="140" fill="#c9b9a6" />
      <rect x="40" y="250" width="320" height="6" fill="#8d7e6e" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect key={i} x={48 + i * 40} y="256" width="4" height="104" fill="#8d7e6e" />
      ))}
      <g className="sway" style={{ transformOrigin: "120px 370px" }}>
        <rect x="95" y="330" width="56" height="44" rx="6" fill="#b5673f" />
        <path d="M123 330 q-30 -40 -10 -80 M123 330 q20 -50 0 -90 M123 330 q-10 -30 10 -70" fill="none" stroke="#4f7a5a" strokeWidth="4" strokeLinecap="round" />
      </g>
      <circle cx="200" cy="220" r="4" fill="#ffd27a" className="ring" />
      <rect x="170" y="200" width="60" height="110" rx="12" fill="#1f2a2a" />
      <rect x="177" y="214" width="46" height="80" rx="6" fill="#e8f3ee" />
      <circle cx="200" cy="232" r="10" fill="#6e56cf" />
      <rect x="180" y="250" width="40" height="5" rx="2.5" fill="#6e56cf" />
      <path d="M172 232 q-14 0 -16 14 M228 232 q14 0 16 14" fill="none" stroke="#6e56cf" strokeWidth="3" strokeLinecap="round" className="ring" />
    </svg>
  );
}

/* ---------- Demo: a call desk with chai ---------- */

export function DeskScene({ className }: Props) {
  return (
    <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="800" height="450" fill="#f1f3f2" />
      <rect x="0" y="0" width="800" height="200" fill="#dfe8ec" className="anim-breathe" />
      <rect x="0" y="330" width="800" height="120" fill="#e4dccb" />
      <rect x="60" y="150" width="200" height="90" rx="8" fill="#ffffff" stroke="#d9d4c7" strokeWidth="2" />
      <g transform="translate(470 200)">
        <rect x="0" y="0" width="240" height="8" rx="4" fill="#2d3136" />
        <rect x="22" y="-120" width="196" height="120" rx="8" fill="#1f2a2a" />
        <rect x="30" y="-112" width="180" height="104" rx="4" fill="#e8f3ee" />
        <rect x="46" y="-94" width="100" height="8" rx="4" fill="#8fc7ad" className="pulse" />
        <rect x="46" y="-76" width="140" height="6" rx="3" fill="#cfd8d3" />
        <rect x="46" y="-62" width="120" height="6" rx="3" fill="#cfd8d3" />
        <circle cx="170" cy="-38" r="12" fill="#6e56cf" className="ring" />
      </g>
      <g transform="translate(340 300)">
        <rect x="0" y="0" width="30" height="34" rx="6" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" />
        <path d="M10 -8 q-6 -10 0 -18 M20 -8 q-6 -10 0 -18" fill="none" stroke="#b9b3a3" strokeWidth="2" strokeLinecap="round" className="steam" />
      </g>
      <g transform="translate(396 304)">
        <rect x="0" y="0" width="30" height="34" rx="6" fill="#fff" stroke="#d9d4c7" strokeWidth="1.5" />
        <path d="M10 -8 q-6 -10 0 -18 M20 -8 q-6 -10 0 -18" fill="none" stroke="#b9b3a3" strokeWidth="2" strokeLinecap="round" className="steam" style={{ animationDelay: "1.2s" }} />
      </g>
    </svg>
  );
}
