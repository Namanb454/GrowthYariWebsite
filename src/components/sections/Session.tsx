"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FastForward, Languages, Pause, Play, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { AUDIO, calls, clock, levelStyle, people, type Call } from "@/lib/session";
import { Container, Reveal, SectionHead, Waveform } from "@/components/ui/primitives";

const ease = [0.16, 1, 0.3, 1] as const;

const SPEEDS = [1, 1.5, 2] as const;

export function Session() {
  const [openId, setOpenId] = useState<Call["id"] | null>(null);
  const call = calls.find((c) => c.id === openId) ?? null;

  return (
    <section id="try" aria-labelledby="try-title" className="relative scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Container>
        <div id="try-title">
          <SectionHead
            label="Hear a session"
            index="03"
            title={
              <>
                Point at a call and <span className="serif">listen in</span> on a real screening.
              </>
            }
            lead="This is the interview your applicants take, with nobody from your team on the call. Yari plays Rekha, a customer who wants something for hair fall; the applicant has to find out what she needs, handle her doubts and close. When the call ends you see the scorecard you would receive."
          />
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {calls.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.08}>
              <CallCard call={c} active={openId === c.id} onOpen={() => setOpenId(c.id)} />
            </Reveal>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {call && (
            <motion.div
              key={call.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease }}
              className="mt-5"
            >
              <Player call={call} onClose={() => setOpenId(null)} />
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-5 text-[13px] text-muted">Sample session from our demo case, a hair oil brand. Names are made up. Your applicants get a case built from your product.</p>
      </Container>
    </section>
  );
}

/* ---------- Hunar-style "listen to a call" card ---------- */

function Avatar({ who, size = "md", glow = false }: { who: "ai" | "applicant"; size?: "sm" | "md" | "lg"; glow?: boolean }) {
  const s = { sm: "size-8 text-[12px]", md: "size-10 text-[13px]", lg: "size-14 text-[17px]" }[size];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-medium ring-2 ring-white transition-shadow duration-300",
        who === "ai" ? "bg-violet-soft text-violet-ink" : "bg-amber-soft text-amber-ink",
        s,
        glow && "shadow-[0_0_0_3px_var(--sage),0_0_24px_rgb(0_166_118/0.45)]",
      )}
      aria-hidden
    >
      {people[who][0]}
    </span>
  );
}

const wave = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.3, 0.7, 0.95, 0.6, 0.4, 0.8, 0.5, 0.65, 0.9, 0.45, 0.3, 0.6, 0.85, 0.5, 0.35];

let hoverTimer: ReturnType<typeof setTimeout> | undefined;

function CallCard({ call, active, onOpen }: { call: Call; active: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => {
        hoverTimer = setTimeout(onOpen, 160);
      }}
      onMouseLeave={() => clearTimeout(hoverTimer)}
      onFocus={onOpen}
      aria-expanded={active}
      className={cn(
        "group flex w-full items-center gap-4 rounded-[18px] bg-white p-4 text-left transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 sm:p-5",
        active ? "shadow-lift ring-2 ring-green/70" : "shadow-soft ring-1 ring-border hover:shadow-lift",
      )}
    >
      <span className="flex -space-x-3">
        <Avatar who="ai" />
        <Avatar who="applicant" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-[16px] font-medium tracking-[-0.01em]">{call.title}</span>
          <span className="rounded-full bg-surface px-2 py-0.5 text-[11.5px] text-ink-soft">{call.language}</span>
        </span>
        <span className="mt-1 block text-[13px] text-muted">
          {call.task} · {people.ai} (AI customer) and {people.applicant}
        </span>
        <span className="mt-2.5 flex h-5 items-center gap-[3px]" aria-hidden>
          {wave.map((h, i) => (
            <span key={i} className="w-[3px] rounded-full bg-ink/25 transition-colors group-hover:bg-green/70" style={{ height: `${h * 100}%` }} />
          ))}
          <span className="num ml-2 text-[12px] text-muted">{clock(call.length)}</span>
        </span>
      </span>
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-full transition-colors", active ? "bg-green text-white" : "bg-ink text-white group-hover:bg-[#2a2a30]")}>
        <Play className="size-5 translate-x-px fill-current" aria-hidden />
        <span className="sr-only">Play {call.title}</span>
      </span>
    </button>
  );
}

/* ---------- The player ---------- */

function Player({ call, onClose }: { call: Call; onClose: () => void }) {
  const reduce = useReducedMotion();
  const audioSrc = AUDIO[call.id];
  const audio = useRef<HTMLAudioElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [time, setTime] = useState(0);
  // Opened by a click on a call card, so it starts playing at once.
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [english, setEnglish] = useState(false);
  const [done, setDone] = useState(false);
  const clockRef = useRef(0);

  const current = call.lines.reduce((idx, l, i) => (l.t <= time ? i : idx), 0);
  const speaker = playing ? call.lines[current].who : null;

  // Drive time from the recording when there is one, else from a timer. Never autoplays.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      let t: number;
      if (audioSrc && audio.current) t = audio.current.currentTime;
      else {
        clockRef.current = Math.min(call.length, clockRef.current + dt * speed);
        t = clockRef.current;
      }
      setTime(t);
      if (t >= call.length - 0.05) {
        setPlaying(false);
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed, audioSrc, call.length]);

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    audio.current?.play().catch(() => setPlaying(false));
  }, []);

  // Keep the current line in view inside the transcript box (not the page).
  useEffect(() => {
    const box = list.current;
    const line = lineRefs.current[current];
    if (!box || !line) return;
    box.scrollTo({ top: line.offsetTop - box.clientHeight / 2 + line.clientHeight / 2, behavior: reduce ? "auto" : "smooth" });
  }, [current, reduce]);

  const seek = useCallback(
    (t: number) => {
      const to = Math.max(0, Math.min(call.length, t));
      clockRef.current = to;
      if (audio.current) audio.current.currentTime = to;
      setTime(to);
      setDone(false);
    },
    [call.length],
  );

  const toggle = () => {
    if (playing) {
      audio.current?.pause();
      setPlaying(false);
      return;
    }
    if (time >= call.length - 0.05) seek(0);
    setDone(false);
    audio.current?.play().catch(() => undefined);
    setPlaying(true);
  };

  const jump = (t: number) => {
    seek(t);
    audio.current?.play().catch(() => undefined);
    setPlaying(true);
  };

  const skip = () => {
    audio.current?.pause();
    setPlaying(false);
    seek(call.length);
    setDone(true);
  };

  const hasEnglish = call.lines.some((l) => l.en);

  return (
    <div className="overflow-hidden rounded-[22px] bg-white shadow-lift">
      {audioSrc && <audio ref={audio} src={audioSrc} preload="metadata" onEnded={() => setDone(true)} />}

      <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="num text-[12px] text-muted">
            {call.task} · {call.title} · {call.language}
          </p>
          <p className="mt-1 text-[14px] leading-snug text-ink-soft">{call.context}</p>
        </div>
        <button type="button" onClick={onClose} className="grid size-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink" aria-label="Close player">
          <X className="size-4" />
        </button>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {/* Speakers and controls */}
        <div className="border-b border-border p-5 sm:p-6 lg:border-r lg:border-b-0">
          <div className="grid grid-cols-2 gap-3">
            {(["ai", "applicant"] as const).map((who) => (
              <div
                key={who}
                className={cn(
                  "flex flex-col items-center rounded-[16px] px-3 py-5 text-center transition-[background-color,box-shadow] duration-300",
                  speaker === who ? "bg-green-soft shadow-[0_0_0_1.5px_var(--sage)]" : "bg-surface",
                )}
              >
                <Avatar who={who} size="lg" glow={speaker === who} />
                <p className="mt-3 text-[15px] font-medium">{people[who]}</p>
                <p className="text-[12px] text-muted">{who === "ai" ? "AI customer" : "Applicant"}</p>
                <div className="mt-3 h-6">
                  {speaker === who ? <Waveform bars={12} color="bg-green" className="h-6" /> : <span className="num text-[11px] text-muted">{playing ? "listening" : " "}</span>}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-[#2a2a30]"
              aria-label={playing ? "Pause" : done ? "Play again" : "Play"}
            >
              {playing ? <Pause className="size-5 fill-current" /> : done ? <RotateCcw className="size-5" /> : <Play className="size-5 translate-x-px fill-current" />}
            </button>
            <div className="min-w-0 flex-1">
              <input
                type="range"
                min={0}
                max={call.length}
                step={0.1}
                value={time}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Seek"
                className="w-full accent-[var(--sage)]"
              />
              <div className="num mt-0.5 flex justify-between text-[12px] text-muted">
                <span>{clock(time)}</span>
                <span>{clock(call.length)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <div className="flex rounded-full bg-surface p-0.5" role="group" aria-label="Playback speed">
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  aria-pressed={speed === s}
                  className={cn("num rounded-full px-2.5 py-1 text-[12px] transition-colors", speed === s ? "bg-white text-ink shadow-soft" : "text-muted hover:text-ink")}
                >
                  {s}×
                </button>
              ))}
            </div>
            {hasEnglish && (
              <button
                type="button"
                onClick={() => setEnglish((v) => !v)}
                aria-pressed={english}
                className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] transition-colors", english ? "bg-ink text-white" : "bg-surface text-ink-soft hover:text-ink")}
              >
                <Languages className="size-3.5" aria-hidden /> Show English
              </button>
            )}
            <button type="button" onClick={skip} className="ml-auto inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] text-ink-soft transition-colors hover:bg-surface hover:text-ink">
              <FastForward className="size-3.5" aria-hidden /> Skip to scorecard
            </button>
          </div>
        </div>

        {/* Live transcript */}
        <div className="p-3 sm:p-4">
          <p className="px-2 pt-1 pb-2 text-[12px] font-medium text-muted">Live transcript</p>
          <ol ref={list} className="relative max-h-[340px] space-y-1 overflow-y-auto pr-1" aria-live="off">
            {call.lines.map((l, i) => {
              const now = i === current && (playing || time > 0);
              const past = l.t < time && !now;
              return (
                <li key={l.t} ref={(n) => void (lineRefs.current[i] = n)}>
                  <button
                    type="button"
                    onClick={() => jump(l.t)}
                    className={cn(
                      "flex w-full gap-3 rounded-[12px] px-2.5 py-2 text-left transition-colors duration-300",
                      now ? "bg-green-soft" : "hover:bg-surface",
                    )}
                  >
                    <span className="num w-9 shrink-0 pt-0.5 text-[11.5px] text-muted">{clock(l.t)}</span>
                    <span className="min-w-0">
                      <span className={cn("text-[12px] font-medium", l.who === "ai" ? "text-violet-ink" : "text-amber-ink")}>{people[l.who]}</span>
                      <span className={cn("block text-[14.5px] leading-snug transition-colors", now ? "text-ink" : past ? "text-ink-soft" : "text-muted")}>{l.text}</span>
                      {english && l.en && <span className="mt-0.5 block text-[13px] leading-snug text-muted italic">{l.en}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden border-t border-border bg-paper"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[26px] tracking-tight">
                  Scorecard · <span className="italic">{call.title}</span>
                </h3>
                <p className="text-[13px] text-muted">No overall score. Each skill stands on its own.</p>
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {call.marks.map((m, i) => (
                  <motion.article
                    key={m.skill}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease }}
                    className="flex flex-col rounded-[16px] bg-white p-5 shadow-soft ring-1 ring-border"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[15px] font-medium">{m.skill}</p>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[12px] font-medium", levelStyle[m.level])}>{m.level}</span>
                    </div>
                    <blockquote className="serif mt-4 border-l-2 border-green pl-3 text-[19px] leading-snug">&ldquo;{m.quote}&rdquo;</blockquote>
                    <p className="mt-3 text-[14px] leading-relaxed text-ink-soft">{m.why}</p>
                    <p className="mt-3 rounded-[10px] bg-surface px-3 py-2 text-[13px] leading-snug text-ink-soft">
                      <span className="font-medium text-ink">Coaching note:</span> {m.tip}
                    </p>
                    <button
                      type="button"
                      onClick={() => jump(m.at)}
                      className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-ink px-3 py-1.5 text-[12.5px] text-white transition-colors hover:bg-[#2a2a30]"
                    >
                      <Play className="size-3 fill-current" aria-hidden /> Hear it at {clock(m.at)}
                    </button>
                  </motion.article>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
