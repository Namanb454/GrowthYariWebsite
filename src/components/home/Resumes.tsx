"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useOnScreen } from "@/lib/motion";
import { Avatar } from "@/components/app/parts";
import { Heading, Note, Section } from "@/components/ui/sections";
import { Segments } from "@/components/ui/Tabs";
import s from "./resumes.module.css";

const people = [
  {
    name: "Neha K.",
    color: "#ffd0d7",
    skills: "Good communication, team player, MS Office",
    lines: [
      { mine: false, text: "₹349 is too much for hair oil." },
      { mine: true, text: "That’s fair. How long have you been using coconut oil?", mark: true },
      { mine: false, text: "Years. And my hair still falls." },
      { mine: true, text: "So the price isn’t the real worry." },
    ],
    level: "Strong",
    why: "Asked a question first, and found the real worry.",
  },
  {
    name: "Vikram T.",
    color: "#ffe2c9",
    skills: "Good communication, hard working, MS Office",
    lines: [
      { mine: false, text: "₹349 is too much for hair oil." },
      { mine: true, text: "Ours is a premium product, ma’am.", mark: true },
      { mine: false, text: "So is my coconut oil." },
      { mine: true, text: "Okay. Shall I call you later?" },
    ],
    level: "Limited",
    why: "Defended the price, then gave up on the call.",
  },
];

/** Two matching resumes that turn over to show two very different pieces of evidence. */
export function Resumes() {
  const [over, setOver] = useState([false, false]);
  const touched = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(box, 0.35);

  useEffect(() => {
    if (!seen || touched.current) return;
    const id = setTimeout(() => {
      if (!touched.current) setOver([true, true]);
      touched.current = true;
    }, 1900);
    return () => clearTimeout(id);
  }, [seen]);

  const turn = (next: boolean[]) => {
    touched.current = true;
    setOver(next);
  };

  return (
    <Section id="applicants">
      <Heading title="On paper, they look the same.">Both resumes say two years in sales and good communication. Turn them over to see the evidence.</Heading>
      <Segments
        label="Show"
        options={["Their resumes", "Their evidence"]}
        value={over[0] === over[1] ? Number(over[0]) : -1}
        onChange={(i) => turn([!!i, !!i])}
        className="mt-[clamp(28px,4vw,48px)]"
      />
      <div ref={box} className={s.papers}>
        {people.map((p, i) => {
          const first = p.name.split(" ")[0];
          return (
            <article key={p.name} className={cn(s.card, over[i] && s.over)}>
              <button type="button" className={s.press} aria-label={over[i] ? `Show ${p.name}’s resume` : `Show ${p.name}’s evidence`} onClick={() => turn(over.map((v, j) => (i === j ? !v : v)))} />
              <div className={s.front} aria-hidden={over[i]}>
                <div className={s.head}>
                  <Avatar name={p.name} color={p.color} />
                  <div>
                    <b>{p.name}</b>
                    <small>Pune</small>
                  </div>
                </div>
                <div className={s.item}>
                  <small>Experience</small>Sales executive, 2 years
                  <i style={{ width: "92%" }} />
                  <i style={{ width: "78%" }} />
                </div>
                <div className={s.item}>
                  <small>Education</small>BBA, 2023
                </div>
                <div className={s.item}>
                  <small>Skills</small>
                  {p.skills}
                </div>
                <div className={s.item}>
                  <small>Languages</small>Hindi, English
                </div>
              </div>
              <div className={s.back} aria-hidden={!over[i]}>
                <div className={s.head}>
                  <Avatar name={p.name} color={p.color} />
                  <div>
                    <b>{p.name}</b>
                    <small>Evidence: objection handling</small>
                  </div>
                </div>
                <div className={s.lines}>
                  {p.lines.map((l) => (
                    <p key={l.text} className={cn(l.mine && s.mine)}>
                      <small>{l.mine ? first : "Customer"}</small>
                      {l.mark ? <mark className={cn(p.level === "Limited" && s.weak)}>{l.text}</mark> : l.text}
                    </p>
                  ))}
                </div>
                <div className={s.result}>
                  <b className={p.level === "Limited" ? "text-app-orange-ink" : "text-app-green-ink"}>{p.level}</b>
                  <span>{p.why}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <Note>Sample applicants.</Note>
    </Section>
  );
}
