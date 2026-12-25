"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { clamp, mix, mmss, smooth } from "@/lib/math";
import { useStill } from "@/lib/motion";
import { demoHref } from "@/lib/site";
import { energy, speak, type Turn } from "@/lib/voice";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { createScene, type Rect, type Vec3 } from "./scene";
import s from "./hero.module.css";

/* ---------- the sample call the page follows ---------- */

type Proof = { skill: string; level: "Strong" | "Emerging" };
const call: (Turn & { proof?: Proof })[] = [
  { who: 0, text: "₹349 for hair oil? I get coconut oil for ₹120." },
  { who: 1, text: "That’s fair. How long have you been using coconut oil?", proof: { skill: "Objection handling", level: "Strong" } },
  { who: 0, text: "Years. Since my daughter was born." },
  { who: 1, text: "And has the hair fall stopped?", proof: { skill: "Discovery", level: "Emerging" } },
  { who: 0, text: "No. Honestly, that’s why I clicked on your ad." },
  { who: 1, text: "So the price isn’t the real worry. You’ve spent years on something that didn’t work.", proof: { skill: "Listening", level: "Strong" } },
  { who: 0, text: "Exactly. What if this one doesn’t either?" },
  { who: 1, text: "Then return it within seven days. Shall I send one bottle today?", proof: { skill: "Closing", level: "Strong" } },
  { who: 0, text: "Okay. One bottle." },
];
const voice = speak(call);
const moments = call.flatMap((u, i) => (u.proof ? [{ ...u.proof, text: u.text, span: voice.spans[i] }] : []));

/* ---------- the applicants who answer in the hero ---------- */

const applicants = [
  { name: "Neha K.", job: "selling hair oil", asked: "₹349 is too much for hair oil.", said: "That’s fair. How long have you been using coconut oil?", result: "Handles objections: strong", at: [1.35, 0.55] },
  { name: "Vikram T.", job: "selling hair oil", asked: "₹349 is too much for hair oil.", said: "Ours is a premium product, ma’am.", result: "Handles objections: limited", at: [2.5, -0.2] },
  { name: "Sana R.", job: "customer support", asked: "I paid twice and nobody told me.", said: "I can see both payments. One goes back to you today.", result: "Solves the problem: strong", at: [0.55, -0.45] },
  { name: "Arjun M.", job: "selling to clinics", asked: "I’m between patients. Just email me.", said: "Of course. What should it answer, so it’s worth opening?", result: "Keeps the call alive: strong", at: [1.95, 0.8] },
].map((a) => ({ ...a, voice: speak([{ who: 1, text: a.said }]) }));

const BEFORE = 1; // seconds of quiet before an applicant answers
const AFTER = 2.3; // seconds their result stays up

/**
 * The top of the homepage: a crowd of applicants, each one a small voice. They answer the AI customer one at a time.
 * As the visitor scrolls, the crowd gathers into one person's call, and that call becomes their report.
 */
export function Hero() {
  const still = useStill();
  const [speaker, setSpeaker] = useState({ who: 0, turn: 0 });
  const [playing, setPlaying] = useState(true);
  const [picked, setPicked] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ playing, picked });
  const control = useRef<{ next: () => void; redraw: () => void; settle: () => void }>(null);

  useEffect(() => {
    live.current = { playing, picked };
    control.current?.redraw();
  }, [playing, picked]);
  useEffect(() => control.current?.settle(), [speaker]);

  useEffect(() => {
    const stage = root.current!;
    const part = (name: string) => stage.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    const canvas = part("sea") as unknown as HTMLCanvasElement;
    const [hero, tag, sub, pin] = ["hero", "tag", "sub", "pin"].map(part);
    const steps = ["step1", "step2", "step3"].map(part);
    const slots = steps.map((e) => e.querySelector<HTMLElement>('[data-part="slot"]')!);
    const label = tag.querySelector("b")!;
    const wires = [...stage.querySelectorAll<SVGGElement>('[data-part="wire"]')];
    const columns = [...stage.querySelectorAll<HTMLElement>('[data-part="moment"]')];

    const small = window.innerWidth < 700;
    const scene = createScene(canvas, voice, moments.map((m) => m.span), small);
    const place = ([x, z]: number[]) =>
      scene.seat(...((small ? [x * 0.42 - 0.45, z - 0.2] : window.innerWidth / window.innerHeight < 1.1 ? [x * 0.5 - 0.1, z] : [x, z]) as [number, number]));

    let who = 0;
    let time = 0; // seconds since this applicant was picked
    let level = 0;
    let peak = 0.3;
    let look = 1.35;
    let spot = place(applicants[0].at);
    let bands: Vec3 = [0, 0, 0];
    let clock = 6.2;
    let dim = 0;
    let lit = [1, 1, 1, 1];
    const pointer: Vec3 = [0, 0, 0];
    const mouse = { x: 0.5, over: false, px: 0, py: 0 };

    function answer(next: number, at?: [number, number]) {
      who = next;
      time = 0;
      level = 0;
      spot = at ? scene.seat(...at) : place(applicants[next].at);
      label.textContent = applicants[next].name;
      setSpeaker((p) => ({ who: next, turn: p.turn + 1 }));
    }

    function advance(dt: number) {
      const a = applicants[who];
      const end = BEFORE + a.voice.length + AFTER;
      time += dt;
      if (time > end) return answer((who + 1) % applicants.length);
      const t = time - BEFORE;
      level = smooth(0.1, 0.8, time) * (1 - smooth(end - 0.55, end, time));
      const near = a.voice.syllables.filter((q) => Math.abs(q.c - t) < q.r * 3);
      const k = 1 - Math.exp(-dt * 22);
      bands = [0.12, 0.34, 0.6].map((f, i) => {
        const e = near.reduce((sum, q) => sum + energy(q, t, f) + 0.42 * q.a * Math.exp(-(((t - q.c) / q.r) ** 2)), 0);
        return bands[i] + (Math.min(1.15, e) - bands[i]) * k;
      }) as Vec3;
      const top = 0.26 + Math.max(...bands) * 0.8;
      peak += (top - peak) * Math.min(1, dt * (top > peak ? 9 : 1.6));
      look += (spot[0] - look) * Math.min(1, dt * 1.3);
      const words = part("said").children;
      a.voice.words.forEach((w, j) => words[j]?.toggleAttribute("data-on", t >= w.t - 0.05));
      const text = t > a.voice.length - 0.35 ? a.result : a.name;
      if (label.textContent !== text) label.textContent = text;
    }

    /** Runs the current applicant to the end of their line, for a still picture. */
    function finish() {
      const until = BEFORE + applicants[who].voice.length + 0.4;
      while (time < until) advance(0.05);
      level = 1;
      bands = [0.4, 0.62, 0.5];
      peak = 0.78;
    }

    function measure() {
      scene.resize();
      const lines = wires[0]?.ownerSVGElement;
      if (!lines?.clientWidth) return;
      const left = lines.getBoundingClientRect().left;
      moments.forEach((m, i) => {
        const a = ((m.span[0] + m.span[1]) / 2 / voice.length) * lines.clientWidth;
        const b = columns[i].getBoundingClientRect().left - left + 0.5;
        wires[i].querySelector("path")!.setAttribute("d", `M${a} 6V16C${a} 32 ${b} 20 ${b} 38`);
        wires[i].querySelector("circle")!.setAttribute("cx", String(a));
      });
    }

    const show = (e: HTMLElement, o: number) => {
      e.style.opacity = String(o);
      e.style.visibility = o < 0.02 ? "hidden" : "visible";
    };
    const onScreen = () => {
      const r = stage.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    };

    function draw() {
      const [w, h] = scene.size();
      const p = clamp((window.scrollY - stage.offsetTop) / h, 0, 3.6); // screens scrolled
      show(hero, 1 - smooth(0.12, 0.5, p));
      show(steps[0], smooth(0.85, 1.1, p) * (1 - smooth(1.6, 1.82, p)));
      show(steps[1], smooth(1.85, 2.08, p) * (1 - smooth(2.55, 2.75, p)));
      show(steps[2], smooth(2.85, 3.1, p));
      dim += ((p > 1.75 ? 1 : 0) - dim) * (still ? 1 : 0.12);
      const pick = live.current.picked;
      lit = lit.map((a, i) => a + ((p > 2.8 && pick >= 0 && i !== pick ? 0 : 1) - a) * (still ? 1 : 0.16));

      scene.aim(still ? 0 : Math.sin(clock * 0.13) * 0.22 + (mouse.x - 0.5) * 0.5, look);
      const hit = mouse.over ? scene.ground(mouse.px, mouse.py) : null;
      if (hit) {
        pointer[0] += (hit[0] - pointer[0]) * 0.16;
        pointer[1] += (hit[1] - pointer[1]) * 0.16;
      }
      pointer[2] += ((hit ? 1 : 0) - pointer[2]) * 0.08;

      const o = canvas.getBoundingClientRect();
      const [a, b, c] = slots.map((e) => {
        const r = e.getBoundingClientRect();
        return [((r.left - o.left + r.width / 2) / w) * 2 - 1, 1 - ((r.top - o.top + r.height / 2) / h) * 2, r.width / w, r.height / h];
      });
      const k1 = smooth(1.6, 2, p);
      const k2 = smooth(2.55, 3, p);
      const rect = a.map((v, i) => mix(mix(v, b[i], k1), c[i], k2)) as Rect;
      scene.render({ clock, morph: smooth(0.3, 1.05, p), level, dim, energy: bands, pointer, speaker: spot, rect, lit });

      const seen = scene.live ? (1 - smooth(0.05, 0.3, p)) * smooth(0.3, 0.8, level) : 0;
      tag.style.opacity = String(seen);
      if (seen > 0) {
        const [x, y] = scene.project(spot[0], peak * level, spot[1]);
        const half = tag.offsetWidth / 2;
        const top = sub.getBoundingClientRect().bottom + tag.offsetHeight + 6;
        tag.style.transform = `translate(${clamp(((x + 1) / 2) * w - half, 12, w - half * 2 - 12)}px, ${Math.max(top, ((1 - y) / 2) * h)}px) translateY(-100%)`;
      }
    }

    let id = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (onScreen()) {
        if (live.current.playing) {
          clock += dt;
          advance(dt);
        }
        draw();
      }
      id = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const [w, h] = scene.size();
      mouse.x = clamp(e.clientX / w);
      mouse.over = e.clientY > h * 0.5 && window.scrollY < h * 0.4;
      mouse.px = e.clientX;
      mouse.py = e.clientY;
    };
    const onLeave = () => {
      mouse.over = false;
    };
    /* Click anyone in the crowd to hear them. */
    const onClick = (e: MouseEvent) => {
      const [, h] = scene.size();
      if ((e.target as Element).closest("a, button") || window.scrollY > h * 0.3 || e.clientY < h * 0.52) return;
      const at = scene.ground(e.clientX, e.clientY);
      if (at) answer((who + 1) % applicants.length, at);
    };
    const redraw = () => {
      if (still) draw();
    };
    /* While paused, a new applicant appears with their line already spoken. */
    const settle = () => {
      if (still || !live.current.playing) finish();
      redraw();
    };
    control.current = { next: () => answer((who + 1) % applicants.length), redraw, settle };

    const resized = new ResizeObserver(() => {
      measure();
      draw();
    });
    resized.observe(canvas);
    document.fonts?.ready.then(measure);
    measure();
    if (still) {
      settle();
      window.addEventListener("scroll", draw, { passive: true });
    } else id = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    pin.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(id);
      resized.disconnect();
      window.removeEventListener("scroll", draw);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      pin.removeEventListener("click", onClick);
      control.current = null;
      scene.destroy();
    };
  }, [still]);

  const now = applicants[speaker.who];
  return (
    <div ref={root} data-tone="night" className={s.stage}>
      <div data-part="pin" className={s.pin}>
        <canvas data-part="sea" className={s.sea} aria-hidden />
        <div data-part="tag" className={s.tag} aria-hidden>
          <b />
        </div>

        <section data-part="hero" className={s.hero}>
          <div className={cn("wrap", s.heroTop)}>
            <h1>Proof your next salesperson can sell.</h1>
            <div data-part="sub" className={s.sub}>
              <p>Applicants spend about an hour on realistic sales tasks. You open the calls, emails and follow-ups behind every skill, before the interview.</p>
              <div className={cn("flex flex-wrap gap-2.5", s.buttons)}>
                <ButtonLink href={demoHref} look="light">
                  Book a demo
                </ButtonLink>
                <ButtonLink href="#how" look="ghost">
                  See how it works
                </ButtonLink>
              </div>
            </div>
          </div>
          <div className={s.live}>
            <div className={cn("wrap", s.liveRow)}>
              <div className={s.caption}>
                <p className={s.asked}>AI customer: “{now.asked}”</p>
                <p className={s.who}>
                  {now.name}, {now.job}
                </p>
                <p key={speaker.turn} data-part="said" className={s.said}>
                  {now.voice.words.map((w, i) => (
                    <span key={i}>{w.text} </span>
                  ))}
                </p>
              </div>
              <div className={s.controls}>
                <button type="button" className={s.control} onClick={() => control.current?.next()}>
                  Next applicant
                </button>
                {!still && (
                  <button type="button" className={s.control} onClick={() => setPlaying((v) => !v)}>
                    {playing ? "Pause" : "Play"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section data-part="step1" className={s.step}>
          <div className={cn("wrap", s.inner)}>
            <h2>Every applicant gets the same tough customer.</h2>
            <p className={s.lead}>The AI picks up, says ₹349 is too much, and waits. This is Priya’s full call. Everyone who applies faces the same one.</p>
            <div data-part="slot" className={s.slot} />
            <div className={s.axis} aria-hidden>
              {[0, 0.25, 0.5, 0.75, 1].map((x) => (
                <span key={x}>{mmss(x * voice.length)}</span>
              ))}
            </div>
            <div className={s.key}>
              <span className={s.ai}>AI customer</span>
              <span>Applicant</span>
            </div>
          </div>
        </section>

        <section data-part="step2" className={s.step}>
          <div className={cn("wrap", s.inner)}>
            <h2>GrowthYari finds the proof of each skill.</h2>
            <div data-part="slot" className={s.slot} />
            <svg className={s.wires} aria-hidden>
              {moments.map((m) => (
                <g key={m.skill} data-part="wire" fill="none" stroke="#ff8094" strokeWidth="1.5">
                  <path />
                  <circle cy="5" r="3" fill="#ff8094" />
                </g>
              ))}
            </svg>
            <div className={s.moments}>
              {moments.map((m) => (
                <div key={m.skill} data-part="moment">
                  <b>{m.skill}</b>
                  <p>“{m.text}”</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section data-part="step3" className={s.step}>
          <div className={cn("wrap", s.inner, s.result)}>
            <div>
              <h2>It lands in your dashboard.</h2>
              <p className={s.lead}>Every applicant gets a page like this. Each skill has a level and the exact words behind it. Pick a skill to find it in the call.</p>
            </div>
            <div className={s.report}>
              <div className={s.person}>
                <span className={s.initials} aria-hidden>
                  PS
                </span>
                <div>
                  <h3>Priya S.</h3>
                  <p>Inside sales, Pune. Finished today.</p>
                </div>
                <span className={s.must}>3 of 4 must-haves</span>
              </div>
              <div data-part="slot" className={s.slot} />
              <div className={s.rows} data-picked={picked >= 0 || undefined}>
                {moments.map((m, i) => (
                  <button key={m.skill} type="button" aria-pressed={picked === i} onClick={() => setPicked(picked === i ? -1 : i)}>
                    <b>{m.skill}</b>
                    <q>{m.text}</q>
                    <em className={cn(m.level !== "Strong" && s.middle)}>{m.level}</em>
                  </button>
                ))}
              </div>
              <div className={s.actions} aria-hidden>
                <span>Play the call</span>
                <span>Shortlist</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
