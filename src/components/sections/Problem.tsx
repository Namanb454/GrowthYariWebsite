"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Container, Corners, Reveal, SectionHead, Waveform } from "@/components/ui/primitives";

const roles = [
  "Telesales executive",
  "Customer support agent",
  "Business development rep",
  "Collections agent",
  "Insurance advisor",
  "Inbound sales",
  "Contact centre agent",
  "Lead qualification",
];

export function RoleMarquee() {
  return (
    <section className="border-y border-line bg-paper py-6">
      <Container className="flex flex-col items-center gap-4 sm:flex-row sm:gap-10">
        <p className="label shrink-0 text-muted">Ready-made interviews for</p>
        <div className="relative w-full overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee gap-10">
            {[...roles, ...roles].map((r, i) => (
              <span key={i} className="flex items-center gap-10 text-[15px] whitespace-nowrap text-ink/70">
                {r}
                <span className="size-1 rounded-full bg-ink/25" />
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

const calls = [
  ["#212", "No answer", "0:40"],
  ["#213", "Not a fit", "3:10"],
  ["#214", "Call back", "1:05"],
  ["#215", "Not a fit", "4:20"],
  ["#216", "No answer", "0:35"],
  ["#217", "Wrong number", "0:20"],
] as const;

function CallLog() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const t = setInterval(() => setN((v) => (v >= calls.length ? 3 : v + 1)), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="h-[168px] space-y-1.5 overflow-hidden">
      <AnimatePresence initial={false}>
        {calls
          .slice(0, n)
          .reverse()
          .slice(0, 4)
          .map(([id, o, t]) => (
            <motion.div
              key={id}
              layout
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between rounded-lg border border-line bg-white px-3 py-2 text-[13px]"
            >
              <span className="font-mono text-ink/40">Applicant {id}</span>
              <span className={o === "Not a fit" ? "text-coral" : "text-ink/60"}>{o}</span>
              <span className="font-mono text-[12px] text-ink/40">{t}</span>
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

function TwoRecruiters() {
  return (
    <div className="h-[168px] space-y-2">
      <div className="rounded-lg border border-line bg-white px-3 py-2 text-[13px]">
        <span className="font-mono text-ink/40">Same applicant · same answers</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[
          ["Recruiter A", "Reject", "Rushed — 9 calls left", "text-coral bg-coral/10"],
          ["Recruiter B", "Shortlist", "Liked her energy", "text-green-700 bg-green-50"],
        ].map(([r, v, why, c]) => (
          <div key={r} className="rounded-lg border border-line bg-white p-3">
            <p className="text-[12px] text-ink/50">{r}</p>
            <p className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[12px] font-medium ${c}`}>{v}</p>
            <p className="mt-2 text-[12px] text-ink/50">“{why}”</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResumeVsVoice() {
  return (
    <div className="relative h-[168px]">
      <div className="absolute top-0 left-0 w-[72%] rotate-[-3deg] rounded-lg border border-line bg-white p-3 shadow-soft">
        <p className="label text-[9px]! text-ink/40">Resume</p>
        <p className="mt-2 text-[13px] text-ink/70 line-through decoration-coral/70">Excellent communication skills</p>
        <p className="mt-1 text-[13px] text-ink/70 line-through decoration-coral/70">Customer-focused team player</p>
        <div className="mt-2 space-y-1">
          <div className="h-1.5 w-[90%] rounded bg-ink/5" />
          <div className="h-1.5 w-[70%] rounded bg-ink/5" />
        </div>
      </div>
      <div className="absolute right-0 bottom-0 w-[70%] rotate-[2deg] rounded-lg bg-ink p-3 text-white shadow-soft">
        <p className="text-[12px] text-white/60">Customer: “I&apos;m not interested.”</p>
        <Waveform bars={30} color="bg-mint" className="mt-2 h-6" />
      </div>
    </div>
  );
}

const cells = [
  {
    n: "01",
    title: "Claims, not demonstrated abilities",
    body: "A resume says what someone can do. It rarely shows how they handle a real conversation.",
    visual: <CallLog />,
  },
  {
    n: "02",
    title: "Gut feeling, not evidence",
    body: "Two equally good applicants can get different answers, depending on who picked up the phone that day.",
    visual: <TwoRecruiters />,
  },
  {
    n: "03",
    title: "Generic screening",
    body: "A resume tells you little about how someone handles a customer who says “I'm not interested.” Role-specific assessments show it.",
    visual: <ResumeVsVoice />,
  },
];

export function Problem() {
  return (
    <section className="relative pt-16 pb-8 sm:pt-24 sm:pb-12">
      <Container>
        <SectionHead
          label="The problem"
          index="01"
          title={
            <>
              A resume tells you what someone claims. <span className="serif text-green">Not what they can do.</span>
            </>
          }
          lead="Hiring shouldn't be a guessing game. Resumes highlight qualifications, experience and skills, but they rarely show how someone communicates, handles challenges, thinks critically or performs in real workplace situations. Employers deserve more than claims. They deserve evidence."
        />

        <div className="relative mt-12 grid border-t border-l border-line md:grid-cols-3">
          <Corners />
          {cells.map((c, i) => (
            <Reveal key={c.n} delay={i * 0.08} className="relative border-r border-b border-line p-6 sm:p-8">
              {i === 2 && <div className="dots pointer-events-none absolute top-0 right-0 h-32 w-40 text-green/25 [mask-image:radial-gradient(at_top_right,black,transparent_70%)]" />}
              <p className="font-mono text-[13px] text-ink/35">{c.n}</p>
              <div className="mt-6">{c.visual}</div>
              <h3 className="mt-8 text-xl tracking-tight">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{c.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
