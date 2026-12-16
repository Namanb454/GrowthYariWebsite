"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Mic, PencilLine, Phone, RotateCcw, Video } from "lucide-react";
import { site, tasks } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Container, Eyebrow } from "@/components/ui/primitives";

type Kind = (typeof tasks)[number]["kind"];

const kindStyle: Record<Kind, { icon: typeof Video; chip: string; label: string }> = {
  video: { icon: Video, chip: "bg-pink-soft text-pink-ink", label: "Video" },
  call: { icon: Phone, chip: "bg-violet-soft text-violet-ink", label: "AI call" },
  voice: { icon: Mic, chip: "bg-blue-soft text-blue-ink", label: "Voice" },
  written: { icon: PencilLine, chip: "bg-amber-soft text-amber-ink", label: "Written" },
  revision: { icon: RotateCcw, chip: "bg-green-soft text-green-ink", label: "Revision" },
};

function Head() {
  return (
    <div className="max-w-[720px]">
      <Eyebrow tone="violet">Inside the assessment</Eyebrow>
      <h2 className="display mt-4 text-[40px] sm:text-[52px]">
        Eight tasks. The real work of a <span className="serif">sales</span> role.
      </h2>
      <p className="mt-5 max-w-[600px] text-[17px] leading-relaxed text-muted sm:text-[18px]">
        One case study, one company, one product, start to finish. About {site.assessmentMinutes} minutes, and candidates can pause between tasks.
      </p>
    </div>
  );
}

export function Tasks() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, reduce ? 0 : -distance]);
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.max(0, Math.min(7, Math.floor(((v - 0.05) / 0.9) * 8)))));

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - track.current.clientWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section id="tasks" className="bg-surface">
      {/* Desktop: vertical scroll moves the strip sideways */}
      <div ref={section} className="hidden h-[260vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <Container>
            <Head />
          </Container>
          <div ref={track} className="mt-14 overflow-visible pl-[max(2rem,calc((100vw-1120px)/2+2rem))]">
            <motion.ol style={{ x }} className="flex w-max gap-5 pr-[20vw]">
              {tasks.map((t, i) => (
                <TaskCard key={t.n} task={t} active={i === active} />
              ))}
            </motion.ol>
          </div>
        </div>
      </div>

      {/* Tablets and phones: swipe sideways */}
      <div className="py-24 lg:hidden">
        <Container>
          <Head />
        </Container>
        <ol className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {tasks.map((t) => (
            <TaskCard key={t.n} task={t} active />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TaskCard({ task, active }: { task: (typeof tasks)[number]; active: boolean }) {
  const k = kindStyle[task.kind];
  const Icon = k.icon;
  return (
    <li
      className={cn(
        "flex w-[280px] shrink-0 snap-start flex-col rounded-[20px] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[320px]",
        active ? "-translate-y-2 shadow-lift" : "shadow-[0_0_0_1px_var(--border)]",
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium", k.chip)}>
          <Icon className="size-3.5" aria-hidden /> {k.label}
        </span>
        <span className="num text-[13px] text-muted">Task {task.n}</span>
      </div>
      <h3 className="mt-10 text-[22px] leading-tight font-medium tracking-[-0.03em]">{task.name}</h3>
      <p className="mt-2 text-[14px] text-muted">{task.format}</p>
      <p className="mt-8 flex items-baseline gap-1.5 border-t border-border pt-4">
        <Minutes value={task.minutes} run={active} />
        <span className="text-[13px] text-muted">min</span>
      </p>
    </li>
  );
}

/** Counts up once, the first time its card becomes active. */
function Minutes({ value, run }: { value: number; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const done = useRef(false);
  useEffect(() => {
    if (!ref.current || done.current || !run || !inView) return;
    done.current = true;
    if (reduce) return;
    const node = ref.current;
    const c = animate(0, value, { duration: 0.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (node.textContent = String(Math.round(v))) });
    return () => c.stop();
  }, [run, inView, value, reduce]);
  return (
    <span ref={ref} className="num text-[32px] leading-none">
      {value}
    </span>
  );
}
