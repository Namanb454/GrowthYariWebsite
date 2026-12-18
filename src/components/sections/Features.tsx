"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, Eye, Pause, Play, Smartphone } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Label, Reveal, SampleTag, Waveform } from "@/components/ui/primitives";

/* ---------------- Interactive scorecard ---------------- */

type SkillId = "objection" | "clarity" | "listening";
const skills: { id: SkillId; label: string; score: number; why: string; color: string }[] = [
  {
    id: "objection",
    label: "Objection handling",
    score: 86,
    why: "When the customer said the price was too high, she asked what they were comparing it with before offering a discount.",
    color: "#a796ff",
  },
  { id: "clarity", label: "Clarity", score: 84, why: "Explained the plan in under a minute without jargon.", color: "#7db8f0" },
  { id: "listening", label: "Listening", score: 72, why: "Missed the customer's mention of a budget limit.", color: "#5fdcb0" },
];

const transcript: { who: "agent" | "cand"; t: string; text: string; tags?: SkillId[]; miss?: boolean }[] = [
  { who: "cand", t: "0:07", text: "Hi sir, I'm calling about the billing software you enquired about. Do you have two minutes?" },
  { who: "agent", t: "0:14", text: "Okay, quickly. Humara budget zyada nahi hai — around ₹2,000 a month, max.", tags: ["listening"], miss: true },
  {
    who: "cand",
    t: "0:21",
    text: "Sure. The Pro plan gives you GST invoices, stock tracking and WhatsApp payment reminders in one app. Setup takes one day.",
    tags: ["clarity"],
  },
  { who: "agent", t: "0:38", text: "Price kya hai?" },
  { who: "cand", t: "0:40", text: "It's ₹3,500 a month.", tags: ["listening"], miss: true },
  { who: "agent", t: "0:44", text: "Bahut mehnga hai. That's too expensive." },
  { who: "cand", t: "0:47", text: "I understand. Aap abhi kis se compare kar rahe hain?", tags: ["objection"] },
  { who: "agent", t: "0:52", text: "Another app charges ₹2,500." },
  {
    who: "cand",
    t: "0:55",
    text: "Does that one track stock? If it saves even one wrong order a month, the difference pays for itself. I can also offer your first month at ₹2,500.",
    tags: ["objection", "clarity"],
  },
  { who: "cand", t: "1:15", text: "Sending the details now. Can I call you Friday at 11 to answer any questions?" },
];

function InteractiveScorecard() {
  const [sel, setSel] = useState<SkillId>("objection");
  const skill = skills.find((s) => s.id === sel)!;
  const listRef = useRef<HTMLDivElement>(null);

  // Bring the first highlighted line into view inside the transcript (without moving the page).
  useEffect(() => {
    const list = listRef.current;
    const first = list?.querySelector<HTMLElement>(`[data-tags~="${sel}"]`);
    if (list && first) list.scrollTo({ top: Math.max(0, first.offsetTop - 16), behavior: "smooth" });
  }, [sel]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-[#E5F1FD] text-[13px] font-semibold text-[#0B4F8A]">SI</span>
          <div>
            <p className="flex items-center gap-2 text-[14px] font-medium">
              Sneha Iyer <SampleTag dark />
            </p>
            <p className="text-[12px] text-white/45">Inside Sales Executive · Hinglish · 81/100</p>
          </div>
        </div>
        <span className="rounded-full bg-mint/15 px-3 py-1 text-[12px] text-mint">Above pass mark of 65 · Ready for round 2</span>
      </div>

      <div className="grid flex-1 md:grid-cols-[260px_1fr]">
        <div className="space-y-2 border-b border-white/10 p-4 md:border-r md:border-b-0">
          <p className="label px-1 pb-1 text-white/40">Point at a score</p>
          {skills.map((s) => {
            const on = s.id === sel;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSel(s.id)}
                onMouseEnter={() => setSel(s.id)}
                onFocus={() => setSel(s.id)}
                aria-pressed={on}
                className={cn("relative w-full rounded-xl p-3 text-left transition-colors", on ? "bg-white/[0.08]" : "hover:bg-white/[0.04]")}
              >
                {on && <motion.span layoutId="sc-ring" className="absolute inset-0 rounded-xl border" style={{ borderColor: s.color }} />}
                <div className="relative flex items-baseline justify-between">
                  <span className="text-[13.5px] text-white/85">{s.label}</span>
                  <span className="font-mono text-xl">
                    {s.score}
                    <span className="text-[12px] text-white/35">/100</span>
                  </span>
                </div>
                <div className="relative mt-2 flex gap-[3px]">
                  <span className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="relative overflow-hidden text-[12.5px] leading-relaxed text-white/55"
                    >
                      <span className="block pt-2.5">“{s.why}”</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>

        <div ref={listRef} className="relative max-h-[430px] space-y-1 overflow-y-auto p-4 [scrollbar-color:rgb(255_255_255/0.15)_transparent]">
          {transcript.map((l, i) => {
            const hit = l.tags?.includes(sel);
            return (
              <motion.div
                key={i}
                data-tags={l.tags?.join(" ")}
                animate={{ opacity: hit ? 1 : 0.35 }}
                transition={{ duration: 0.3 }}
                className="relative flex gap-3 rounded-xl px-3 py-2"
                style={{ background: hit ? `color-mix(in oklab, ${skill.color} 12%, transparent)` : "transparent" }}
              >
                {hit && <span className="absolute top-2 bottom-2 left-0 w-[2px] rounded-full" style={{ background: skill.color }} />}
                <span className="w-8 shrink-0 pt-0.5 font-mono text-[11px] text-white/35">{l.t}</span>
                <div className="min-w-0">
                  <span className={cn("label text-[9.5px]!", l.who === "agent" ? "text-white/40" : "text-[#9bb5f0]")}>
                    {l.who === "agent" ? "Yari · AI customer" : "Sneha · applicant"}
                  </span>
                  <p className="text-[14px] leading-relaxed text-white/90">{l.text}</p>
                  {hit && l.miss && (
                    <p className="mt-1 flex items-center gap-1 text-[11.5px] text-mustard">
                      <AlertTriangle className="size-3" /> Budget limit mentioned, not picked up
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Small tiles ---------------- */

const mixed = [
  ["Sir,", "hi"],
  ["aapka", "hi"],
  ["refund", "en"],
  ["process", "en"],
  ["ho gaya hai,", "hi"],
  ["it will reflect in", "en"],
  ["3 to 5 working days.", "en"],
] as const;

function LanguagesTile() {
  return (
    <div className="flex h-full flex-col p-6">
      <div className="relative flex h-28 items-center justify-center">
        <div className="absolute size-28 rounded-full bg-mint/20 blur-2xl" />
        <div className="relative flex flex-wrap justify-center gap-2">
          {["English", "हिंदी", "Hinglish"].map((l, i) => (
            <motion.span
              key={l}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "rounded-full px-3 py-1 text-[13px]",
                l === "Hinglish" ? "bg-white text-ink shadow-[0_0_30px_rgb(127_240_198/0.5)]" : "glass-dark text-white/70",
              )}
            >
              {l}
            </motion.span>
          ))}
        </div>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed">
        {mixed.map(([w, l], i) => (
          <span key={i} className={l === "hi" ? "text-mint" : "text-white/80"}>
            {w}{" "}
          </span>
        ))}
      </p>
      <h3 className="mt-auto pt-6 text-lg tracking-tight">Built for how India speaks</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-white/50">
        Applicants switch languages mid-sentence. So do your customers. Yari understands mixed-language speech and replies the same way.
      </p>
    </div>
  );
}

const personas = [
  { who: "Rahul, 35 · Term insurance", line: "“I'm healthy. Insurance is a waste of money.”", mood: "Sceptical" },
  { who: "Sneha · Lending app", line: "“My EMI was debited twice this month.”", mood: "Angry" },
  { who: "Dr. Mehta · Clinic owner", line: "“Just send me an email.”", mood: "Busy" },
  { who: "Parent · Edtech", line: "“It renewed without a reminder.”", mood: "Upset" },
];

function RolePlayTile() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % personas.length), 2800);
    return () => clearInterval(t);
  }, []);
  const p = personas[i]!;
  return (
    <div className="flex h-full flex-col p-6">
      <div className="relative h-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl glass-dark p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-white/50">{p.who}</span>
              <span className="rounded-full bg-coral/15 px-2 py-0.5 text-[11px] text-coral">{p.mood}</span>
            </div>
            <p className="mt-2 font-serif text-[19px] leading-snug text-white">{p.line}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <h3 className="mt-auto pt-6 text-lg tracking-tight">Role-plays from your business</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-white/50">
        Applicants sell your product, not a made-up one. Yari plays the customers your team faces every day.
      </p>
    </div>
  );
}

function RecordingTile() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex items-center gap-3 rounded-xl glass-dark p-3">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-ink"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </button>
        <Waveform bars={34} active={playing} color="bg-white/70" className="h-7 flex-1 justify-between" />
        <span className="font-mono text-[11px] text-white/40">14:08</span>
      </div>
      <h3 className="mt-auto pt-6 text-lg tracking-tight">Recording + transcript</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-white/50">Replay any interview and check the score yourself.</p>
    </div>
  );
}

function AlwaysOnTile() {
  return (
    <div className="flex h-full flex-col p-6">
      <div className="relative flex h-[60px] items-center">
        <div className="absolute left-0 h-16 w-28 rounded-full bg-[#4b6cb7]/40 blur-2xl" />
        <p className="relative font-mono text-5xl tracking-tighter">
          24<span className="text-white/40">h</span>
        </p>
        <Smartphone className="relative ml-auto size-5 text-white/40" />
      </div>
      <h3 className="mt-auto pt-6 text-lg tracking-tight">Works on any phone</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-white/50">Runs in the browser. No app, no scheduling, available all day.</p>
    </div>
  );
}

function UpfrontTile() {
  return (
    <div className="flex h-full flex-col p-6">
      <div className="flex flex-wrap gap-1.5">
        {["Opening", "Questioning", "Objections", "Closing"].map((s) => (
          <span key={s} className="flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-[12px] text-white/70">
            <Eye className="size-3 text-mint" /> {s}
          </span>
        ))}
      </div>
      <h3 className="mt-auto pt-6 text-lg tracking-tight">Criteria shown upfront</h3>
      <p className="mt-1 text-[13.5px] leading-relaxed text-white/50">
        Applicants see what they&apos;ll be judged on, and get feedback afterwards.
      </p>
    </div>
  );
}

/* ---------------- Section ---------------- */

function Tile({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal delay={delay} className={cn("overflow-hidden rounded-[22px] border border-white/[0.08] bg-white/[0.03]", className)}>
      {children}
    </Reveal>
  );
}

export function Features() {
  return (
    <section id="scorecard" className="relative scroll-mt-16 px-3 sm:px-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night py-16 text-white sm:rounded-[48px] sm:py-24">
        {/* notches */}
        <div className="absolute top-0 left-1/2 h-6 w-40 -translate-x-1/2 rounded-b-[20px] bg-paper" />
        <div className="absolute bottom-0 left-1/2 h-6 w-40 -translate-x-1/2 rounded-t-[20px] bg-paper" />
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60%] -translate-x-1/2 rounded-full bg-green/25 blur-[120px]" />

        <Container className="relative">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <Label dark index="04">
                Evidence-backed evaluations
              </Label>
              <h2 className="mt-5 text-[2.35rem] leading-[1.02] text-balance sm:text-5xl lg:text-[3.6rem]">
                Don&apos;t just see the evaluation. <span className="serif text-mint">See the evidence</span> behind it.
              </h2>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/55">
                GrowthYari helps you understand not only how an applicant performed, but also why they received a particular evaluation: competency-level scores, supporting quotes, recordings and transcripts, and the reasoning behind each one. Move beyond a single score. Understand the person behind the performance.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-3 lg:grid-cols-3">
            <Tile className="lg:col-span-2 lg:row-span-2">
              <InteractiveScorecard />
            </Tile>
            <Tile delay={0.05}>
              <LanguagesTile />
            </Tile>
            <Tile delay={0.1}>
              <RolePlayTile />
            </Tile>
            <Tile delay={0.05}>
              <RecordingTile />
            </Tile>
            <Tile delay={0.1}>
              <AlwaysOnTile />
            </Tile>
            <Tile delay={0.15}>
              <UpfrontTile />
            </Tile>
          </div>
        </Container>
      </div>
    </section>
  );
}
