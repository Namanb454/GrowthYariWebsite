"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { useTabs } from "@/components/ui/Tabs";
import { CallScreen, ListScreen, PersonScreen, Sidebar, ThesisScreen } from "./hire-screens";
import s from "./hire.module.css";

const steps = [
  { when: "Tuesday, 4 pm", title: "You set up the job", text: "Choose the skills and send everyone one link.", menu: "Hiring Thesis", Screen: ThesisScreen },
  { when: "Tuesday, 9 pm", title: "Neha takes the test", text: "An AI customer pushes back, and she answers.", menu: "", Screen: CallScreen },
  { when: "Wednesday, 9:30 am", title: "You see who can sell", text: "Everyone is checked against your must-haves.", menu: "Applicants", Screen: ListScreen },
  { when: "Wednesday, 9:41 am", title: "You open her evidence", text: "Hear the answer, then ask her to interview.", menu: "Applicants", Screen: PersonScreen },
];

/** One hire, told in four steps over one product window. */
export function HireStory() {
  const [open, setOpen] = useState(0);
  const { tab } = useTabs(steps.length, open, setOpen, "hire");
  return (
    <>
      <div role="tablist" aria-label="One hire, step by step" className={s.steps}>
        {steps.map((step, i) => (
          <button key={step.title} {...tab(i)}>
            <small>{step.when}</small>
            <b>{step.title}</b>
            {step.text}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="hire-panel" aria-labelledby={`hire-tab-${open}`} tabIndex={0} className={s.window}>
        <Sidebar active={steps[open].menu} />
        <div className={s.screens}>
          {steps.map(({ title, Screen }, i) => (
            <div key={title} className={cn(s.screen, i === open && s.open)}>
              <Screen />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
