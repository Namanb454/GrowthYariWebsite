/**
 * Painted morning landscape: warm sky, layered hazy hills, mustard fields and a few trees.
 * Pure SVG (no image request), with a turbulence filter for painterly edges and a soft grain.
 * Swap for a generated painting later by replacing this component with an <Image>.
 */
export function Landscape({ className, id = "ls" }: { className?: string; id?: string }) {
  const u = (name: string) => `${id}-${name}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={u("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb6d9" />
          <stop offset="0.38" stopColor="#c9d9e4" />
          <stop offset="0.62" stopColor="#f3dcc0" />
          <stop offset="0.78" stopColor="#f7c99a" />
        </linearGradient>
        <radialGradient id={u("sun")} cx="0.68" cy="0.5" r="0.32">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="1" />
          <stop offset="0.18" stopColor="#ffe6b0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd59a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u("h1")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9b9c9" />
          <stop offset="1" stopColor="#c8cfd2" />
        </linearGradient>
        <linearGradient id={u("h2")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7f9aa6" />
          <stop offset="1" stopColor="#a7b5b2" />
        </linearGradient>
        <linearGradient id={u("h3")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d7f6e" />
          <stop offset="1" stopColor="#7f9a7c" />
        </linearGradient>
        <linearGradient id={u("field")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7c25a" />
          <stop offset="0.5" stopColor="#e3c443" />
          <stop offset="1" stopColor="#b99a2c" />
        </linearGradient>
        <linearGradient id={u("grass")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f8f3f" />
          <stop offset="1" stopColor="#3f5f2c" />
        </linearGradient>
        <filter id={u("paint")} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="14" />
        </filter>
        <filter id={u("soft")}>
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id={u("grain")}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
        </filter>
      </defs>

      {/* sky and sun */}
      <rect width="1600" height="900" fill={`url(#${u("sky")})`} />
      <rect width="1600" height="900" fill={`url(#${u("sun")})`} />

      {/* clouds */}
      <g filter={`url(#${u("soft")})`} fill="#fff" opacity="0.75">
        <ellipse cx="300" cy="170" rx="210" ry="38" />
        <ellipse cx="420" cy="150" rx="140" ry="34" />
        <ellipse cx="1180" cy="120" rx="240" ry="34" />
        <ellipse cx="1330" cy="140" rx="150" ry="28" />
        <ellipse cx="820" cy="230" rx="160" ry="20" opacity="0.6" />
      </g>

      <g filter={`url(#${u("paint")})`}>
        {/* far hills */}
        <path
          d="M0 520 C120 470 220 440 330 455 C430 468 500 420 610 410 C720 400 790 450 900 440 C1020 430 1080 380 1200 390 C1320 400 1420 450 1600 430 L1600 900 L0 900 Z"
          fill={`url(#${u("h1")})`}
        />
        {/* mid hills */}
        <path
          d="M0 575 C140 540 250 520 360 540 C470 560 560 515 690 520 C820 525 900 575 1030 565 C1160 555 1250 505 1390 520 C1480 530 1540 555 1600 550 L1600 900 L0 900 Z"
          fill={`url(#${u("h2")})`}
        />
        {/* near hills */}
        <path
          d="M0 640 C160 610 300 600 440 622 C580 644 700 610 840 615 C980 620 1080 655 1220 645 C1360 635 1480 610 1600 620 L1600 900 L0 900 Z"
          fill={`url(#${u("h3")})`}
        />
        {/* mustard fields */}
        <path d="M0 700 C260 672 520 668 800 680 C1080 692 1340 676 1600 666 L1600 900 L0 900 Z" fill={`url(#${u("field")})`} />
        {/* field rows */}
        <g stroke="#a8892a" strokeOpacity="0.35" strokeWidth="3" fill="none">
          <path d="M0 735 C300 712 600 712 900 722 C1150 730 1400 716 1600 706" />
          <path d="M0 775 C300 752 620 752 920 764 C1180 774 1420 756 1600 748" />
          <path d="M0 822 C320 800 650 800 960 812 C1220 822 1440 806 1600 798" />
        </g>
        {/* grass band */}
        <path d="M0 860 C300 838 640 842 980 852 C1250 860 1450 846 1600 840 L1600 900 L0 900 Z" fill={`url(#${u("grass")})`} />
      </g>

      {/* trees */}
      <g filter={`url(#${u("paint")})`}>
        <g fill="#3d5a3a">
          <rect x="182" y="610" width="10" height="70" fill="#4a3b2a" />
          <ellipse cx="187" cy="600" rx="62" ry="46" />
          <ellipse cx="160" cy="620" rx="40" ry="30" />
          <ellipse cx="220" cy="618" rx="44" ry="30" />
        </g>
        <g fill="#4a6a45" opacity="0.9">
          <rect x="1393" y="620" width="8" height="52" fill="#4a3b2a" />
          <ellipse cx="1397" cy="612" rx="44" ry="34" />
          <ellipse cx="1424" cy="628" rx="30" ry="22" />
        </g>
        <g fill="#56705a" opacity="0.7">
          <ellipse cx="1040" cy="628" rx="26" ry="20" />
          <ellipse cx="1068" cy="634" rx="18" ry="14" />
        </g>
      </g>

      {/* morning haze and grain */}
      <rect y="560" width="1600" height="160" fill="#fff4e4" opacity="0.18" filter={`url(#${u("soft")})`} />
      <rect width="1600" height="900" filter={`url(#${u("grain")})`} />
    </svg>
  );
}
