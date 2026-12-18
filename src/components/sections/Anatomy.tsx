"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Label, Reveal } from "@/components/ui/primitives";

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
    who: "You give",
    body: "Your job description, sales script, the objections your customers raise and a few recordings of your best calls.",
    out: "Yari learns how your team actually sells.",
    y: 372,
    c: "#3E8EDE",
    bg: "#E5F1FD",
    fg: "#0B4F8A",
  },
  {
    id: "rubric",
    n: "02",
    title: "Interview plan and rubric",
    who: "You approve",
    body: "A 15-minute plan with role-plays from your business, the skills that matter, how much each counts, and your pass mark.",
    out: "Everyone is judged on the same standard.",
    y: 252,
    c: "#FFB224",
    bg: "#FFF4E0",
    fg: "#8A4B00",
  },
  {
    id: "interview",
    n: "03",
    title: "Voice interview",
    who: "Yari runs",
    body: "Yari talks to each applicant in English, Hindi or Hinglish, plays your customer in the role-plays and follows up on every answer.",
    out: "No one from your team is on the call.",
    y: 132,
    c: "#6E56CF",
    bg: "#EEEAFE",
    fg: "#4A3AA0",
  },
  {
    id: "scorecard",
    n: "04",
    title: "Scorecard",
    who: "You get",
    body: "A score out of 100 and a score for every skill, each linked to the exact quote and the moment in the recording, plus a short summary.",
    out: "You decide in minutes, with the proof in front of you.",
    y: 12,
    c: "#00A676",
    bg: "#E7F6F0",
    fg: "#00704F",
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

function Plate({ id, y, n, active, dim, color, tint }: { id: LayerId; y: number; n: string; active: boolean; dim: boolean; color: string; tint: string }) {
  return (
    <motion.g
      animate={{ y: active ? y - 16 : y, opacity: dim ? 0.3 : 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ color: active ? color : "#111114", transition: "color .3s" }}
    >
      {/* side faces */}
      <polygon points={`${CX - W},${H / 2} ${CX},${H} ${CX},${H + T} ${CX - W},${H / 2 + T}`} fill="#efeff2" stroke="currentColor" strokeWidth="1" />
      <polygon points={`${CX},${H} ${CX + W},${H / 2} ${CX + W},${H / 2 + T} ${CX},${H + T}`} fill="#e4e4e9" stroke="currentColor" strokeWidth="1" />
      {/* top face + content, drawn flat then projected */}
      <g transform={ISO}>
        <rect x="0" y="0" width={S} height={S} rx="10" fill={active ? tint : "white"} stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" style={{ transition: "fill .3s" }} />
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

const CYCLE = 3200;

export function Anatomy() {
  const [hover, setHover] = useState<LayerId | null>(null);
  const [auto, setAuto] = useState<LayerId>("material");
  const reduce = useReducedMotion();
  const active = hover ?? auto;

  useEffect(() => {
    if (hover || reduce) return;
    const t = setTimeout(() => {
      const i = layers.findIndex((l) => l.id === auto);
      setAuto(layers[(i + 1) % layers.length]!.id);
    }, CYCLE);
    return () => clearTimeout(t);
  }, [auto, hover, reduce]);

  return (
    <section className="relative overflow-hidden border-y border-line bg-white py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <Label>Interview anatomy</Label>
          <h2 className="mt-5 text-[2.35rem] leading-[1.02] text-balance text-ink sm:text-5xl lg:text-[3.4rem]">
            Four layers make every interview. <span className="serif">You control two of them.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
            You give us your material and approve the standard. Yari runs the interview on that standard and builds the scorecard. Point at a layer to
            see what goes into it.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <ol className="order-2 space-y-2.5 lg:order-1">
            {layers.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setHover(l.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(l.id)}
                    onBlur={() => setHover(null)}
                    className={cn("block w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5", on ? "shadow-soft" : "border-transparent opacity-60")}
                    style={{ background: on ? l.bg : "transparent", borderColor: on ? `${l.c}55` : "transparent" }}
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full font-mono text-[12px] font-medium" style={{ background: on ? "#fff" : l.bg, color: l.fg }}>
                        {l.n}
                      </span>
                      <span className="text-[17px] font-medium text-ink">{l.title}</span>
                      <span className="ml-auto rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-medium" style={{ color: l.fg }}>
                        {l.who}
                      </span>
                    </span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          className="block overflow-hidden"
                        >
                          <span className="block pt-3 pl-11 text-[15px] leading-relaxed text-ink/75">{l.body}</span>
                          <span className="mt-2 flex items-center gap-2 pl-11 text-[13.5px] font-medium" style={{ color: l.fg }}>
                            <ArrowRight className="size-3.5" /> {l.out}
                          </span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </li>
              );
            })}
          </ol>

          <Reveal className="order-1 lg:order-2">
            <svg viewBox="0 0 540 620" className="mx-auto w-full max-w-[480px]" role="img" aria-label="Exploded diagram of an interview: your material, the plan and rubric, the voice interview and the scorecard">
              {layers.map((l) => (
                <g key={l.id} onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} className="cursor-default">
                  <Plate id={l.id} y={l.y} n={l.n} active={active === l.id} dim={active !== l.id} color={l.c} tint={l.bg} />
                </g>
              ))}
            </svg>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
