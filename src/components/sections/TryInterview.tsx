"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mic, Play, RotateCcw, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/cn";
import { Button, Container, Reveal, SectionHead } from "@/components/ui/primitives";
import { demoHref, tryHref } from "@/lib/site";

type Line = { who: "agent" | "cand"; text: string };
type Role = { id: string; label: string; scenario: string; skills: string[]; lines: Line[]; result: [string, number][] };

const roles: Role[] = [
  {
    id: "telesales",
    label: "Telesales executive",
    scenario: "A clinic owner says “Send me an email” thirty seconds into the call.",
    skills: ["Opening", "Questioning", "Objection handling", "Closing"],
    lines: [
      { who: "agent", text: "Haan, boliye. Actually I'm between patients — just send me an email." },
      { who: "cand", text: "Sure, I will. Ek quick question so I send the right thing — how do patients book appointments with you today?" },
      { who: "agent", text: "Mostly phone calls. My receptionist handles it, but she misses a lot." },
      { who: "cand", text: "That's exactly what we fix. Can I take two minutes on Thursday at 1pm to show you how?" },
    ],
    result: [
      ["Opening", 7],
      ["Questioning", 8],
      ["Objection handling", 8],
      ["Closing", 7],
    ],
  },
  {
    id: "support",
    label: "Customer support agent",
    scenario: "A customer's refund has failed twice and they want a manager.",
    skills: ["Empathy", "Clarity", "Problem-solving", "Escalation"],
    lines: [
      { who: "agent", text: "This is the third time I'm calling! Mera refund do baar fail ho chuka hai. Get me your manager." },
      { who: "cand", text: "I'm really sorry, teen baar call karna frustrating hai. Let me pull up your order so you don't have to repeat anything." },
      { who: "agent", text: "Fine. Order number is 4471." },
      { who: "cand", text: "Thank you. It failed because the bank account was closed. I'll move it to your UPI today and raise a priority ticket with my supervisor." },
    ],
    result: [
      ["Empathy", 9],
      ["Clarity", 8],
      ["Problem-solving", 7],
      ["Escalation", 8],
    ],
  },
  {
    id: "insurance",
    label: "Insurance advisor",
    scenario: "A customer believes he doesn't need cover because he's healthy.",
    skills: ["Explaining terms simply", "Trust", "Honest selling"],
    lines: [
      { who: "agent", text: "Main bilkul healthy hoon, gym jaata hoon. Why would I waste money on insurance?" },
      { who: "cand", text: "Being healthy is the best time to buy, actually. Who would manage expenses at home if your income stopped?" },
      { who: "agent", text: "My parents depend on me. But what if I never claim?" },
      { who: "cand", text: "Term insurance pays only if something happens to you — that's why it's cheap. I'd rather you buy the right cover than the biggest one." },
    ],
    result: [
      ["Explaining terms simply", 8],
      ["Trust", 8],
      ["Honest selling", 9],
    ],
  },
];

type Phase = "idle" | "consent" | "live" | "done";

/** Long waveform that runs behind the phone: coloured where it has "played", grey after. */
function Backwave({ active }: { active: boolean }) {
  const bars = 140;
  return (
    <div className="pointer-events-none absolute inset-x-0 top-1/2 flex h-40 -translate-y-1/2 items-center justify-center gap-[5px] overflow-hidden mask-fade-x" aria-hidden>
      {Array.from({ length: bars }).map((_, i) => {
        const h = Math.round(12 + Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11)) * 88);
        const played = i < bars / 2;
        const t = i / (bars / 2);
        return (
          <span
            key={i}
            className={cn("w-[3px] shrink-0 rounded-full", active && played && "animate-wave")}
            style={{
              height: `${h}%`,
              animationDelay: `${(i * 70) % 1000}ms`,
              background: played ? `color-mix(in oklab, #00a676 ${Math.round((1 - t) * 100)}%, #4b6cb7)` : "rgb(13 15 14 / 0.1)",
              opacity: played ? Math.round((0.35 + t * 0.6) * 100) / 100 : 1,
            }}
          />
        );
      })}
    </div>
  );
}

export function TryInterview() {
  const [roleId, setRoleId] = useState(roles[0]!.id);
  const [phase, setPhase] = useState<Phase>("idle");
  const [lineIdx, setLineIdx] = useState(0);
  const [sound, setSound] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const role = roles.find((r) => r.id === roleId)!;

  const stopAll = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);
  useEffect(() => stopAll, [stopAll]);

  // Play the scripted sample; agent and candidate lines are spoken by the browser's voice when sound is on.
  useEffect(() => {
    if (phase !== "live") return;
    const line = role.lines[lineIdx];
    if (!line) {
      timer.current = setTimeout(() => setPhase("done"), 600);
      return;
    }
    let advanced = false;
    const next = () => {
      if (advanced) return;
      advanced = true;
      timer.current = setTimeout(() => setLineIdx((i) => i + 1), 450);
    };
    const canSpeak = sound && typeof window !== "undefined" && "speechSynthesis" in window;
    if (canSpeak) {
      const u = new SpeechSynthesisUtterance(line.text);
      u.lang = "en-IN";
      u.rate = 1.03;
      u.pitch = line.who === "agent" ? 0.9 : 1.15;
      const indian = window.speechSynthesis.getVoices().filter((v) => v.lang === "en-IN" || v.lang === "hi-IN");
      const pick = indian[line.who === "agent" ? 0 : 1] ?? indian[0];
      if (pick) u.voice = pick;
      u.onend = next;
      u.onerror = next;
      window.speechSynthesis.speak(u);
      timer.current = setTimeout(next, 1500 + line.text.length * 80);
    } else {
      timer.current = setTimeout(next, 1300 + line.text.length * 28);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [phase, lineIdx, role, sound]);

  const start = () => {
    stopAll();
    setLineIdx(0);
    setPhase("live");
  };
  const reset = (id?: string) => {
    stopAll();
    if (id) setRoleId(id);
    setLineIdx(0);
    setPhase("idle");
  };
  const speaking = phase === "live" ? role.lines[lineIdx]?.who : undefined;

  return (
    <section id="try" className="relative scroll-mt-20 overflow-hidden py-28 sm:py-36">
      <Container>
        <SectionHead
          align="center"
          label="Try it yourself"
          index="03"
          title={
            <>
              Take a 2-minute interview <span className="serif text-green">as a candidate.</span>
            </>
          }
          lead="Pick a role, talk to our voice agent, and see the scorecard it writes about you. Or hear a short sample right here."
        />

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2" role="radiogroup" aria-label="Choose a role">
          {roles.map((r) => {
            const on = r.id === roleId;
            return (
              <button
                key={r.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => reset(r.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[14px] transition-colors",
                  on ? "text-white" : "border border-line bg-white text-ink/70 hover:text-ink",
                )}
              >
                {on && <motion.span layoutId="try-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                <span className="relative">{r.label}</span>
              </button>
            );
          })}
        </Reveal>
        <p className="mt-4 text-center text-[14px] text-muted">{role.scenario}</p>
      </Container>

      <Reveal delay={0.15} className="relative mt-12 flex justify-center">
        <Backwave active={phase === "live"} />

        {/* phone */}
        <div className="relative w-[290px] rounded-[48px] bg-gradient-to-b from-[#d9d8d2] to-[#b9b8b1] p-[3px] shadow-[0_40px_80px_-30px_rgb(13_15_14/0.45)] sm:w-[310px]">
          <div className="rounded-[45px] bg-ink p-[9px]">
            <div className="relative flex h-[600px] flex-col overflow-hidden rounded-[37px] bg-white">
              <div className="absolute top-2.5 left-1/2 z-10 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-ink" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#e8f7f0] via-[#eef0fb]/60 to-transparent" />
              <div className="relative flex items-center justify-between px-7 pt-3.5 text-[12px] font-semibold">
                <span>9:41</span>
                <span className="flex items-center gap-1.5">
                  {phase !== "idle" && phase !== "consent" && (
                    <button type="button" onClick={() => setSound((s) => !s)} aria-label={sound ? "Mute sample" : "Unmute sample"}>
                      {sound ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
                    </button>
                  )}
                  5G
                </span>
              </div>

              <AnimatePresence mode="wait">
                {phase === "idle" && (
                  <Screen key="idle">
                    <span className="mx-auto mt-6 flex size-11 items-center justify-center rounded-xl bg-ink">
                      <span className="flex h-4 items-end gap-[2px]">
                        {[6, 10, 14, 16].map((h, i) => (
                          <span key={i} className={cn("w-[3px] rounded", i === 3 ? "bg-green" : "bg-white")} style={{ height: h }} />
                        ))}
                      </span>
                    </span>
                    <h3 className="mt-5 text-center text-[22px] leading-tight tracking-tight">
                      Your interview for
                      <br />
                      <span className="serif text-green">{role.label}</span>
                    </h3>
                    <p className="mt-3 text-center text-[13px] leading-relaxed text-ink/55">
                      About 2 minutes. One role-play with an AI customer. Speak naturally — English, Hindi or Hinglish.
                    </p>
                    <div className="mt-auto">
                      <button
                        type="button"
                        onClick={() => setPhase("consent")}
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-[14px] font-medium text-white"
                      >
                        <Play className="size-4" /> Hear a sample
                      </button>
                    </div>
                  </Screen>
                )}

                {phase === "consent" && (
                  <Screen key="consent">
                    <p className="label mt-6 text-green">Before you start</p>
                    <h3 className="mt-2 text-[22px] tracking-tight">You&apos;ll be assessed on</h3>
                    <ul className="mt-4 space-y-2">
                      {role.skills.map((s, i) => (
                        <motion.li
                          key={s}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.06 * i }}
                          className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5 text-[13px]"
                        >
                          <span className="font-mono text-[11px] text-ink/35">0{i + 1}</span>
                          {s}
                        </motion.li>
                      ))}
                    </ul>
                    <p className="mt-auto rounded-xl bg-paper p-3 text-[11.5px] leading-relaxed text-ink/60">
                      The interview is recorded so your answers can be scored. In this sample, both voices are played by your
                      browser.
                    </p>
                    <button
                      type="button"
                      onClick={start}
                      className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-green text-[14px] font-medium text-white"
                    >
                      <Mic className="size-4" /> I agree, start
                    </button>
                  </Screen>
                )}

                {(phase === "live" || phase === "done") && (
                  <Screen key="live">
                    <div className="mt-5 flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-coral">
                        <span className="size-1.5 animate-pulse rounded-full bg-coral" />
                        {phase === "done" ? "ENDED" : "REC"}
                      </span>
                      <span className="label text-[9px]! text-ink/40">Sample</span>
                    </div>
                    <div className="mt-3 flex flex-1 flex-col justify-end gap-2 overflow-hidden">
                      {role.lines.slice(0, phase === "done" ? role.lines.length : lineIdx + 1).map((l, i) => (
                        <motion.div
                          key={`${roleId}-${i}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            "max-w-[88%] rounded-2xl px-3 py-2 text-[12.5px] leading-snug",
                            l.who === "agent" ? "self-start rounded-bl-md bg-paper text-ink" : "self-end rounded-br-md bg-ink text-white",
                          )}
                        >
                          {l.text}
                        </motion.div>
                      ))}
                    </div>
                    {phase === "live" ? (
                      <div className="mt-3 flex flex-col items-center gap-2 pb-1">
                        <p className="text-[11px] text-ink/50">{speaking === "agent" ? "AI customer is speaking" : "Candidate is answering"}</p>
                        <span className="relative flex size-12 items-center justify-center rounded-full bg-ink text-white">
                          <span className="absolute inset-0 animate-ping rounded-full bg-green/30" />
                          <Mic className="relative size-4" />
                        </span>
                      </div>
                    ) : (
                      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-3 rounded-2xl border border-line bg-white p-3">
                        <p className="label text-[9px]! text-ink/45">Sample scorecard</p>
                        <div className="mt-2 space-y-1.5">
                          {role.result.map(([k, v], i) => (
                            <div key={k} className="flex items-center gap-2 text-[11.5px]">
                              <span className="w-24 shrink-0 truncate text-ink/65">{k}</span>
                              <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
                                <motion.div
                                  className="h-full rounded-full bg-ink"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${v * 10}%` }}
                                  transition={{ delay: 0.2 + i * 0.08, duration: 0.8 }}
                                />
                              </div>
                              <span className="w-5 text-right font-mono">{v}</span>
                            </div>
                          ))}
                        </div>
                        <button type="button" onClick={() => reset()} className="mt-2.5 flex w-full items-center justify-center gap-1.5 text-[12px] text-green-700">
                          <RotateCcw className="size-3" /> Try another role
                        </button>
                      </motion.div>
                    )}
                  </Screen>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>

      <Container className="mt-12 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {phase === "done" ? (
            <motion.div key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-4 text-center">
              <p className="text-lg">That&apos;s what your applicants experience. Want this for your open roles?</p>
              <Button href={demoHref} variant="dark" arrow>
                Book a demo
              </Button>
            </motion.div>
          ) : (
            <motion.div key="cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-4">
              <Button href={tryHref} variant="dark" size="lg" arrow>
                Start the demo interview
              </Button>
              <p className="flex items-center gap-1.5 text-[12.5px] text-muted">
                <ShieldCheck className="size-3.5" /> Uses your microphone. Your recording is deleted after the demo.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}

function Screen({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="relative flex flex-1 flex-col px-5 pb-6"
    >
      {children}
    </motion.div>
  );
}
