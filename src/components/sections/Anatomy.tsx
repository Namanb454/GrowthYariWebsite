"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { Button, Container, Reveal } from "@/components/ui/primitives";

/**
 * Exploded isometric view of what goes into one interview.
 * Each layer is drawn flat on a 220×220 square, then projected with an isometric matrix.
 */

const S = 220; // flat square size
const T = 9; // plate thickness
const CX = 270; // centre x in the viewBox
const ISO = `matrix(0.866 0.5 -0.866 0.5 ${CX} 0)`;
const W = S * 0.866; // half-width of the projected rhombus
const H = S; // projected rhombus height (S * 0.5 * 2)

const layers = [
  {
    id: "material",
    n: "01",
    title: "Your material",
    body: "Job description, sales or support scripts, common objections and recordings of your best calls.",
    y: 372,
    side: "left",
  },
  {
    id: "interview",
    n: "02",
    title: "Voice interview",
    body: "Questions about the candidate, then role-plays where the agent plays your customer and follows up on every answer.",
    y: 252,
    side: "right",
  },
  {
    id: "rubric",
    n: "03",
    title: "Your rubric",
    body: "The skills you care about, the weight of each one, and your pass mark. You approve it before anything goes live.",
    y: 132,
    side: "left",
  },
  {
    id: "scorecard",
    n: "04",
    title: "Scorecard",
    body: "A score per skill with the exact quotes behind it, a result against your pass mark, plus the recording and transcript.",
    y: 12,
    side: "right",
  },
] as const;

type LayerId = (typeof layers)[number]["id"];

function PlateContent({ id }: { id: LayerId }) {
  const stroke = "currentColor";
  if (id === "material")
    return (
      <g>
        {[
          [24, 26],
          [88, 18],
          [152, 30],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="50" height="66" rx="4" fill="white" stroke={stroke} />
            {[0, 1, 2, 3, 4].map((k) => (
              <line key={k} x1={x! + 8} x2={x! + (k === 4 ? 26 : 42)} y1={y! + 14 + k * 9} y2={y! + 14 + k * 9} stroke={stroke} opacity="0.45" />
            ))}
          </g>
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={30 + (i % 6) * 28} y={130 + Math.floor(i / 6) * 30} width="20" height="20" rx="3" fill="white" stroke={stroke} opacity="0.7" />
        ))}
      </g>
    );
  if (id === "interview")
    return (
      <g>
        {Array.from({ length: 30 }).map((_, i) => {
          const h = Math.round(8 + Math.abs(Math.sin(i * 0.9)) * 46);
          return <rect key={i} x={22 + i * 6} y={70 - h / 2} width="3" height={h} rx="1.5" fill={stroke} opacity="0.75" />;
        })}
        <rect x="22" y="120" width="110" height="30" rx="10" fill="white" stroke={stroke} />
        <rect x="88" y="160" width="110" height="30" rx="10" fill={stroke} opacity="0.85" />
        <line x1="32" x2="110" y1="135" y2="135" stroke={stroke} opacity="0.4" />
      </g>
    );
  if (id === "rubric")
    return (
      <g>
        {[150, 120, 96, 70, 46].map((w, i) => (
          <g key={i}>
            <line x1="26" x2="194" y1={32 + i * 36} y2={32 + i * 36} stroke={stroke} opacity="0.25" strokeWidth="4" strokeLinecap="round" />
            <line x1="26" x2={26 + w} y1={32 + i * 36} y2={32 + i * 36} stroke={stroke} strokeWidth="4" strokeLinecap="round" />
            <circle cx={26 + w} cy={32 + i * 36} r="7" fill="white" stroke={stroke} />
          </g>
        ))}
      </g>
    );
  return (
    <g>
      {[7, 8, 6].map((v, r) => (
        <g key={r}>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={24 + i * 17.5}
              y={30 + r * 42}
              width="13"
              height="24"
              rx="2"
              fill={i < v ? stroke : "white"}
              stroke={stroke}
              opacity={i < v ? 0.85 : 0.5}
            />
          ))}
        </g>
      ))}
      <circle cx="176" cy="178" r="20" fill="white" stroke={stroke} />
      <path d="M166 178 l7 7 l13 -14" fill="none" stroke={stroke} strokeWidth="2.5" />
      <line x1="26" x2="120" y1="172" y2="172" stroke={stroke} opacity="0.45" />
      <line x1="26" x2="96" y1="186" y2="186" stroke={stroke} opacity="0.45" />
    </g>
  );
}

function Plate({ id, y, n, active, dim }: { id: LayerId; y: number; n: string; active: boolean; dim: boolean }) {
  return (
    <motion.g
      animate={{ y: active ? y - 14 : y, opacity: dim ? 0.35 : 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn("transition-colors duration-300", active ? "text-green" : "text-ink")}
    >
      {/* side faces */}
      <polygon points={`${CX - W},${H / 2} ${CX},${H} ${CX},${H + T} ${CX - W},${H / 2 + T}`} fill="#ecebe5" stroke="currentColor" strokeWidth="1" />
      <polygon points={`${CX},${H} ${CX + W},${H / 2} ${CX + W},${H / 2 + T} ${CX},${H + T}`} fill="#e1dfd7" stroke="currentColor" strokeWidth="1" />
      {/* top face + content, drawn flat then projected */}
      <g transform={ISO}>
        <rect x="0" y="0" width={S} height={S} rx="10" fill="white" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
        <rect x="8" y="8" width={S - 16} height={S - 16} rx="6" fill="none" stroke="currentColor" strokeDasharray="3 4" opacity="0.35" vectorEffect="non-scaling-stroke" />
        <g strokeWidth="1" style={{ vectorEffect: "non-scaling-stroke" }}>
          <PlateContent id={id} />
        </g>
      </g>
      {/* index tag */}
      <text x={CX - W - 22} y={H / 2 + 6} className="fill-current font-mono text-[13px]" textAnchor="end">
        {n}
      </text>
    </motion.g>
  );
}

export function Anatomy() {
  const [hover, setHover] = useState<LayerId | null>(null);
  const left = layers.filter((l) => l.side === "left");
  const right = layers.filter((l) => l.side === "right");

  const Item = ({ l }: { l: (typeof layers)[number] }) => (
    <button
      type="button"
      onMouseEnter={() => setHover(l.id)}
      onMouseLeave={() => setHover(null)}
      onFocus={() => setHover(l.id)}
      onBlur={() => setHover(null)}
      className={cn(
        "block w-full text-left transition-opacity duration-300",
        hover && hover !== l.id ? "opacity-40" : "opacity-100",
      )}
    >
      <span className="font-mono text-[12px] text-ink/35">{l.n}</span>
      <p className="mt-1 text-[17px] leading-relaxed">
        <span className={cn("font-medium transition-colors", hover === l.id ? "text-green" : "text-ink")}>{l.title}</span>
        <span className="text-muted"> — {l.body}</span>
      </p>
    </button>
  );

  return (
    <section className="relative overflow-hidden border-y border-line bg-white py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-line px-3 py-1 text-[12px] text-ink/70">Interview anatomy</span>
            <h2 className="mt-5 max-w-3xl font-serif text-[2.6rem] leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl">
              What goes into every interview, layer by layer.
            </h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
              You set the standard once. The voice agent interviews every applicant against it, and you get a scorecard you
              can check line by line.
            </p>
          </div>
          <Button href="/how-it-works" variant="dark" arrow>
            Explore the process
          </Button>
        </Reveal>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1.35fr_1fr]">
          <div className="order-2 space-y-12 lg:order-1 lg:pt-40">
            {[...left].reverse().map((l) => (
              <Reveal key={l.id}>
                <Item l={l} />
              </Reveal>
            ))}
          </div>

          <Reveal className="order-1 lg:order-2">
            <svg viewBox="0 0 540 620" className="mx-auto w-full max-w-[520px]" role="img" aria-label="Exploded diagram of an interview: your material, voice interview, rubric and scorecard">
              {[...layers].map((l) => (
                <Plate key={l.id} id={l.id} y={l.y} n={l.n} active={hover === l.id} dim={!!hover && hover !== l.id} />
              ))}
            </svg>
          </Reveal>

          <div className="order-3 space-y-12 lg:pb-24">
            {[...right].reverse().map((l) => (
              <Reveal key={l.id}>
                <Item l={l} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
