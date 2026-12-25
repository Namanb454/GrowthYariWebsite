"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { fitCanvas } from "@/lib/canvas";
import type { Piece } from "@/lib/evidence";
import { mmss } from "@/lib/math";
import { useFrames, useOnScreen, useStill } from "@/lib/motion";
import { demoHref } from "@/lib/site";
import { speak } from "@/lib/voice";
import { PieceCard } from "@/components/evidence/PieceCard";
import { ButtonLink } from "@/components/ui/ButtonLink";

const question = speak([{ who: 0, text: "₹349 for hair oil? I get coconut oil for ₹120." }]);
const replies: { piece: Piece; back: string; why: string }[] = (
  [
    { text: "Ours is a premium product, ma’am.", level: "Limited", back: "Then keep it. Bye.", why: "It defends the price. The customer still doesn’t know why it costs more." },
    { text: "That’s fair. How long have you been using coconut oil?", level: "Strong", back: "Years. And my hair still falls.", why: "It accepts the worry, then asks the question that finds the real problem." },
    { text: "I can give you a discount today.", level: "Emerging", back: "How much?", why: "It keeps the call going, but gives money away before asking what’s wrong." },
  ] as const
).map((r) => ({
  back: r.back,
  why: r.why,
  piece: { task: "Objection handling", kind: "call", form: "call", label: "Your answer", length: mmss(speak([{ who: 1, text: r.text }]).length), quote: r.text, shows: "Handles objections", level: r.level },
}));

/** The visitor answers one customer line, and the answer becomes a piece of evidence. Sheets spread out from behind the card. */
export function Closing() {
  const still = useStill();
  const [picked, setPicked] = useState<number | null>(null);
  const [heard, setHeard] = useState(0); // words of the question shown so far
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const run = useRef({ line: -0.8, out: 0, since: 99 }); // `since`: seconds since the visitor answered
  const seen = useOnScreen(section);
  const reply = picked === null ? null : replies[picked];

  useFrames(seen && !still, (dt) => {
    const el = canvas.current;
    const box = card.current;
    if (!el || !box) return;
    const q = run.current;
    q.line += dt;
    q.since += dt;
    const said = question.words.filter((w) => q.line >= w.t - 0.05).length;
    if (!reply && said !== heard) setHeard(said);

    const { x, w, h } = fitCanvas(el);
    const c = box.getBoundingClientRect();
    const o = el.getBoundingClientRect();
    const gap = w < 700 ? 38 : 64;
    q.out = (q.out + dt * 16) % gap;
    for (let d = q.out; d < Math.max(w, h); d += gap) {
      const flash = Math.exp(-(((d - q.since * 720) / 110) ** 2));
      x.beginPath();
      x.roundRect(c.left - o.left - d, c.top - o.top - d, c.width + d * 2, c.height + d * 2, 28 + d * 0.5);
      x.lineWidth = 1.5 + flash * 9;
      x.strokeStyle = `rgb(255 255 255 / ${Math.min(1, d / gap) * Math.exp(-d / (gap * 2.6)) * (0.75 + flash * 0.6)})`;
      x.stroke();
    }
  });

  function choose(i: number | null) {
    run.current.line = -0.4;
    if (i !== null) run.current.since = 0;
    setPicked(i);
    if (i === null) {
      setHeard(0);
      requestAnimationFrame(() => first.current?.focus({ preventScroll: true }));
    }
  }

  return (
    <section ref={section} id="demo" className="relative mt-[clamp(96px,12vw,176px)] overflow-hidden bg-rose">
      <canvas ref={canvas} className="absolute inset-0 size-full" aria-hidden />
      <div className="wrap relative grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-10 py-[clamp(72px,9vw,136px)] lg:min-h-[min(860px,100svh)] lg:grid-cols-[1fr_0.92fr]">
        <div>
          <h2 className="text-[clamp(46px,6.9vw,104px)] leading-[0.94] tracking-[-0.055em]">Make one piece of evidence.</h2>
          <p className="mt-6.5 mb-7.5 max-w-[36ch] text-[clamp(18px,1.5vw,21px)] leading-[1.45]">
            Answer the customer and see what your hiring team would see. In the real test, your product and your customers are in the call.
          </p>
          <ButtonLink href={demoHref}>Book a demo</ButtonLink>
        </div>
        <div ref={card} className="flex flex-col rounded-[28px] bg-night p-[clamp(20px,2.4vw,34px)] text-white lg:min-h-[606px]">
          <p className="flex items-center gap-2 text-[15px] text-haze before:size-2.25 before:rounded-full before:bg-dusk">AI customer</p>
          <p className="mt-4.5 mb-6.5 min-h-[2.36em] font-display text-[clamp(26px,2.5vw,36px)] leading-[1.18] tracking-[-0.03em]">
            {question.words.map((w, i) => (
              <span key={i} className={cn("transition-opacity duration-150", !reply && !still && i >= heard && "opacity-[0.22]")}>
                {w.text}{" "}
              </span>
            ))}
          </p>
          {reply ? (
            <div aria-live="polite" className="animate-[rise_0.45s_cubic-bezier(0.2,0.8,0.2,1)]">
              <div className="text-[clamp(15px,1.35vw,19px)]">
                <PieceCard piece={reply.piece} className="h-[14em]! w-full!" />
              </div>
              <p className="mt-5 text-[18px] leading-[1.45]">{reply.why}</p>
              <p className="mt-2 text-haze">The customer’s next line: “{reply.back}”</p>
              <div className="mt-4.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <button type="button" onClick={() => choose(null)} className="min-h-11 rounded-full bg-white/12 px-5 text-[16px] font-medium hover:bg-white/20">
                  Try another answer
                </button>
                <span className="text-[14px] text-haze-2">A sample. In the real test, applicants speak.</span>
              </div>
            </div>
          ) : (
            <div className="mt-auto flex flex-col gap-2.5">
              {replies.map((r, i) => (
                <button
                  key={r.piece.quote}
                  ref={i ? undefined : first}
                  type="button"
                  onClick={() => choose(i)}
                  className="rounded-2xl bg-white px-5 py-4 text-left text-[18px] leading-[1.35] font-medium text-ink transition-[transform,background-color] duration-200 hover:translate-x-1.5 hover:bg-blush"
                >
                  {r.piece.quote}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
