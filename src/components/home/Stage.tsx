"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { pieces, type Level } from "@/lib/evidence";
import { clamp, mix, smooth } from "@/lib/math";
import { useStill } from "@/lib/motion";
import { Icon } from "@/components/app/Icon";
import { PieceCard } from "@/components/evidence/PieceCard";
import { taskColors } from "@/lib/tasks";
import s from "./stage.module.css";

/** The skills in Neha's report, and which piece of evidence backs each one. */
const skills: { name: string; piece: number; why: string }[] = [
  { name: "Handles objections", piece: 3, why: "Accepted the worry about price, then asked a question." },
  { name: "Asks before pitching", piece: 1, why: "Asked what the customer had tried. Could have gone deeper." },
  { name: "Writes clearly", piece: 5, why: "The answer is in the first line, with a date." },
  { name: "Keeps a lead warm", piece: 6, why: "Remembered the worry, but gave no reason to reply." },
];
const levelTone: Record<Level, string> = { Strong: s.strong, Competent: s.competent, Emerging: s.emerging, Limited: s.emerging };
const team = [
  { name: "Ritu", role: "sales head", color: "#ffd0d7" },
  { name: "Aman", role: "recruiter", color: "#dcd4fb" },
];

type Pose = { x: number; y: number; z: number; size: number; seen: number };
type Box = { x: number; y: number; w: number; h: number };
const between = (a: Pose, b: Pose, k: number): Pose => ({
  x: mix(a.x, b.x, k),
  y: mix(a.y, b.y, k),
  z: mix(a.z, b.z, k),
  size: mix(a.size, b.size, k),
  seen: mix(a.seen, b.seen, k),
});
const count = pieces.length;
const START = 0.95; // where the first step is fully in place
const LAST = 3.7; // the end of the last step, in screens of scrolling

/**
 * Follows the hero. The same eight cards are one applicant's work, then the proof behind each level in the report,
 * then what the applicant shares with the company.
 */
export function Stage() {
  const still = useStill();
  const [picked, setPicked] = useState(0);
  const [shared, setShared] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ picked, shared });
  const touched = useRef({ skill: false, share: false });
  const redraw = useRef<() => void>(null);

  useEffect(() => {
    live.current = { picked, shared };
    redraw.current?.();
  }, [picked, shared]);

  useEffect(() => {
    const stage = root.current!;
    const part = (name: string) => stage.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const all = (name: string) => [...stage.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)];
    const pin = part("pin");
    const steps = ["step1", "step2", "step3"].map(part);
    const cards = all("card");

    let size = { w: 1, h: 1 };
    let card = 1; // width of a card before scaling
    let grid: Box[] = [];
    let [deck, bank, company]: Box[] = Array.from({ length: 3 }, () => ({ x: 0, y: 0, w: 1, h: 1 }));

    const order = pieces.map((_, i) => i); // place in the deck, 0 is the front
    const sent = pieces.map(() => 0); // 0 with the applicant, 1 with the company
    let flipped = 0; // seconds since sharing was switched
    let wasShared = false;
    let waited = 0;
    let cycle = 0;

    function measure() {
      const o = pin.getBoundingClientRect();
      size = { w: o.width, h: o.height };
      const box = (e: Element): Box => {
        const r = e.getBoundingClientRect();
        return { x: r.left - o.left + r.width / 2 - o.width / 2, y: r.top - o.top + r.height / 2 - o.height / 2, w: r.width, h: r.height };
      };
      card = cards[0].offsetWidth;
      grid = all("slot").map(box);
      [deck, bank, company] = ["deck", "bank", "company"].map((n) => box(part(n)));
    }

    const show = (e: HTMLElement, o: number) => {
      e.style.opacity = String(o);
      e.style.visibility = o < 0.02 ? "hidden" : "visible";
    };
    const step = (a: number, b: number, x: number) => (still ? Number(x > (a + b) / 2) : smooth(a, b, x));

    function draw(dt: number) {
      const p = START + clamp((window.scrollY - stage.offsetTop) / size.h, 0, LAST - START);
      show(steps[0], 1 - step(1.42, 1.6, p));
      show(steps[1], step(1.78, 2, p) * (1 - step(2.42, 2.6, p)));
      show(steps[2], step(2.72, 2.95, p));

      /* Shows each skill once by itself, until the visitor picks one. */
      if (!still && !touched.current.skill && p > 1.9 && p < 2.42 && cycle < skills.length) {
        waited += dt;
        if (waited > 2.6) {
          waited = 0;
          cycle++;
          setPicked(cycle % skills.length);
        }
      }
      /* Shares the evidence as the last step arrives, until the visitor uses the switch. */
      if (!touched.current.share) {
        const next = p > 3.12;
        if (next !== live.current.shared) setShared((live.current.shared = next));
      }
      if (live.current.shared !== wasShared) {
        wasShared = live.current.shared;
        flipped = 0;
      }
      flipped += dt;

      const front = skills[live.current.picked].piece;
      cards.forEach((el, i) => {
        const late = i * 0.022;
        const g = grid[i];
        let pose: Pose = { x: g.x, y: g.y, z: 0, size: g.w / card, seen: 1 };

        const place = (i - front + count) % count;
        order[i] += (place - order[i]) * (still ? 1 : 1 - Math.exp(-dt * 7));
        const n = order[i];
        const k2 = step(1.42 + late, 1.84 + late, p);
        pose = between(pose, { x: deck.x, y: deck.y - n * deck.h * 0.062, z: -n * 3, size: (deck.w / card) * (1 - n * 0.045), seen: 1 - smooth(3.3, 4.4, n) }, k2);

        const wait = still ? 0 : (live.current.shared ? i : count - 1 - i) * 0.06;
        const goal = flipped >= wait ? Number(live.current.shared) : Math.round(sent[i]);
        sent[i] += (goal - sent[i]) * (still ? 1 : 1 - Math.exp(-dt * 6.5));
        const q = sent[i];
        const w = (bank.h / 15.625) * 20;
        const fan = (b: Box) => b.x + (i / (count - 1) - 0.5) * (b.w - w);
        const k3 = step(2.42 + late, 2.86 + late, p);
        pose = between(pose, { x: mix(fan(bank), fan(company), q), y: mix(bank.y, company.y, q), z: i * 2, size: w / card, seen: 1 }, k3);

        el.style.transform = `translate(-50%, -50%) translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) scale(${pose.size})`;
        el.style.opacity = String(pose.seen);
        el.style.visibility = pose.seen < 0.02 ? "hidden" : "visible";
      });
    }

    let id = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const r = stage.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) draw(dt);
      id = requestAnimationFrame(frame);
    };

    const again = () => {
      measure();
      draw(0);
    };
    const onScroll = () => draw(0);
    measure();
    const resized = new ResizeObserver(again);
    resized.observe(pin);
    document.fonts?.ready.then(again);
    if (still) {
      redraw.current = onScroll;
      window.addEventListener("scroll", onScroll, { passive: true });
    } else id = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(id);
      redraw.current = null;
      resized.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [still]);

  return (
    <div ref={root} data-tone="night" className={s.stage}>
      <div data-part="pin" className={s.pin}>
        <div data-part="cards" className={s.cards} aria-hidden>
          {pieces.map((p) => (
            <div key={p.task} data-part="card" className={s.card}>
              <PieceCard piece={p} />
            </div>
          ))}
        </div>

        <section data-part="step1" className={s.step}>
          <div className={cn("wrap", s.inner)}>
            <div className={s.head}>
              <h2>Eight tasks leave eight pieces of evidence.</h2>
              <p>Applicants do short pieces of the real job. Each one leaves something you can play, read and check. This is Neha’s.</p>
            </div>
            <ul className={s.grid}>
              {pieces.map((p) => (
                <li key={p.task} data-part="slot">
                  <span className="sr-only">
                    {p.task}. {p.label}: “{p.quote}” {p.shows}: {p.level}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section data-part="step2" className={s.step}>
          <div className={cn("wrap", s.inner, s.result)}>
            <div>
              <h2>Every level points to its proof.</h2>
              <div data-part="deck" className={s.deck} />
            </div>
            <div className={s.report}>
              <div className={s.person}>
                <span className={s.initials} aria-hidden>
                  NK
                </span>
                <div>
                  <h3>Neha K.</h3>
                  <p>Inside sales, Pune. Finished today.</p>
                </div>
              </div>
              <p className={s.hint}>Pick a skill to see the evidence behind it.</p>
              <div className={s.rows}>
                {skills.map((k, i) => (
                  <button
                    key={k.name}
                    type="button"
                    aria-pressed={picked === i}
                    onClick={() => {
                      touched.current.skill = true;
                      setPicked(i);
                    }}
                  >
                    <b>{k.name}</b>
                    <em className={levelTone[pieces[k.piece].level]}>{pieces[k.piece].level}</em>
                    <span>{k.why}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section data-part="step3" className={s.step}>
          <div className={cn("wrap", s.inner)}>
            <div className={s.head}>
              <h2>Everyone who decides sees the same proof.</h2>
              <p>The evidence belongs to the applicant. They share it with your company, and can stop sharing at any time.</p>
            </div>
            <div className={s.panels}>
              <div className={s.bank}>
                <div className={s.panelTop}>
                  <div>
                    <h3>Neha’s evidence</h3>
                    <p>Belongs to Neha</p>
                  </div>
                </div>
                <div data-part="bank" className={s.fan} aria-hidden>
                  {pieces.map((p, i) => (
                    <i key={p.task} style={{ background: `color-mix(in srgb, ${taskColors[p.kind]} 30%, var(--color-night-2))`, left: `${(i / (count - 1)) * 100}%`, transform: `translateX(${(-i / (count - 1)) * 100}%)` }} />
                  ))}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={shared}
                  className={s.switch}
                  onClick={() => {
                    touched.current.share = true;
                    setShared(!shared);
                  }}
                >
                  Share with Kesh Hair Care
                  <span aria-hidden />
                </button>
              </div>
              <div className={s.company} data-shared={shared || undefined}>
                <div className={s.panelTop}>
                  <div>
                    <h3>Kesh Hair Care</h3>
                    <p>Your company</p>
                  </div>
                </div>
                <div data-part="company" className={s.fan} aria-hidden />
                <div className={s.team} aria-live="polite">
                  {/* Both states keep their place, so the panel never changes size. */}
                  <div className={cn(!shared && "invisible")}>
                    {team.map((m) => (
                      <span key={m.name}>
                        <i style={{ background: m.color }} aria-hidden>
                          {m.name[0]}
                        </i>
                        {m.name}, {m.role}
                        <Icon name="check" className="size-4.5 text-app-green" />
                      </span>
                    ))}
                  </div>
                  <p className={cn(shared && "invisible")}>Your team sees nothing until Neha shares it.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
