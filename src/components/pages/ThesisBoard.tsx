"use client";

import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { Note } from "@/components/ui/sections";
import { Segments } from "@/components/ui/Tabs";

const levels = [
  { name: "Essential", note: "They must have it on day one" },
  { name: "Preferred", note: "Good to have, not a deal breaker" },
  { name: "Trainable", note: "You will teach it" },
];
const skills = ["Handles objections", "Finds the real need", "Explains the product", "Asks for the sale", "Writes clear follow-ups", "Knows the industry"];
/** The same job title at three companies. Numbers point at `levels`. */
const companies = [
  { name: "Skincare", sort: [0, 0, 1, 1, 2, 2] },
  { name: "Electronics", sort: [1, 1, 0, 0, 2, 0] },
  { name: "Clinic software", sort: [0, 0, 1, 2, 0, 2] },
];

/** Skills sorted by how much they matter. Pick a company, or press a skill to move it yourself. */
export function ThesisBoard() {
  const [company, setCompany] = useState(0);
  const [sort, setSort] = useState(companies[0].sort);
  const changed = sort.some((v, i) => v !== companies[company]?.sort[i]);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 420, damping: 36 }}>
      <Segments
        label="Type of company"
        options={companies.map((c) => c.name)}
        value={changed ? -1 : company}
        onChange={(i) => {
          setCompany(i);
          setSort(companies[i].sort);
        }}
        className="mt-[clamp(28px,4vw,48px)]"
      />
      <div className="mt-4.5 grid gap-3 rounded-[28px] bg-dusk p-[clamp(14px,2.6vw,36px)] md:grid-cols-3 md:gap-5">
        {levels.map((l, level) => (
          <section key={l.name} aria-label={l.name} className="rounded-[20px] bg-white/45 p-4 md:min-h-[420px] md:p-5">
            <h3 className="text-[26px]">{l.name}</h3>
            <p className="mt-1 text-[16px] text-[#45375f]">{l.note}</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {skills.map(
                (skill, i) =>
                  sort[i] === level && (
                    <motion.li key={skill} layoutId={skill}>
                      <button
                        type="button"
                        aria-label={`${skill}: ${l.name}. Move to ${levels[(level + 1) % 3].name}`}
                        onClick={() => setSort(sort.map((v, j) => (i === j ? (v + 1) % 3 : v)))}
                        className="min-h-13 w-full rounded-2xl bg-white px-4.5 text-left font-app font-medium shadow-[0_10px_22px_-16px_rgb(45_25_95/0.7)] transition-colors hover:bg-ink hover:text-white"
                      >
                        {skill}
                      </button>
                    </motion.li>
                  ),
              )}
            </ul>
          </section>
        ))}
      </div>
      <Note>Sample companies. Press a skill to move it to the next column.</Note>
    </MotionConfig>
  );
}
