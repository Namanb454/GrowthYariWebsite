"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { levels, pieces, type Piece } from "@/lib/evidence";
import { useMedia } from "@/lib/motion";
import { Icon, type IconName } from "@/components/app/Icon";
import { useTabs } from "@/components/ui/Tabs";
import { Player } from "./Player";
import s from "./evidence.module.css";

const icons: Record<Piece["form"], IconName> = { video: "video", call: "phone", voice: "mic", email: "mail", message: "chat" };

/** A few lines of a call or chat. */
function Talk({ lines }: { lines: { mine?: boolean; text: string }[] }) {
  return lines.map((l) => (
    <p key={l.text} className={cn(s.bubble, l.mine && s.mine)}>
      <span className="sr-only">{l.mine ? "Neha: " : "Customer: "}</span>
      {l.text}
    </p>
  ));
}

/** What Neha did in each task, by task name. */
const work: Record<string, (p: Piece) => ReactNode> = {
  Introduction: (p) => (
    <div className={s.video}>
      <span>Tell us about your last sales job.</span>
      <i aria-hidden>NK</i>
      <p className={s.big}>“{p.quote}”</p>
    </div>
  ),
  "Customer discovery": (p) => (
    <>
      <Talk lines={[{ text: "So what is this oil you’re selling?" }, { mine: true, text: p.quote }, { text: "Two shampoos. Nothing worked." }]} />
      <Player words={p.quote} at="0:31" length={p.length!} />
    </>
  ),
  "Product explanation": (p) => (
    <>
      <p className={s.big}>“{p.quote}”</p>
      <ul className={s.claims}>
        <li>
          It’s for hair fall<span>Approved claim</span>
        </li>
        <li>
          Use it twice a week<span>Approved claim</span>
        </li>
        <li>
          <s>It will grow new hair</s>
          <span>Not approved</span>
        </li>
      </ul>
      <Player words={p.quote} at="0:48" length={p.length!} />
    </>
  ),
  "Objection handling": (p) => (
    <>
      <Talk lines={[{ text: "₹349 for hair oil? I get coconut oil for ₹120." }, { mine: true, text: p.quote }, { text: "Years. And my hair still falls." }]} />
      <Player words={p.quote} at="1:16" length={p.length!} />
    </>
  ),
  "Problem diagnosis": (p) => (
    <>
      <Talk lines={[{ text: "I paid twice and nobody told me." }, { mine: true, text: p.quote }]} />
      <Player words={p.quote} at="0:52" length={p.length!} />
    </>
  ),
  "Written reply": (p) => (
    <div className={s.sheet}>
      <small>From Rekha: “Where is my order?”</small>
      <p className={s.big}>{p.quote}</p>
    </div>
  ),
  "Following up": (p) => <Talk lines={[{ mine: true, text: p.quote }]} />,
  "Using feedback": (p) => (
    <>
      <div className={s.sheet}>
        <small>First try</small>
        <p>
          <s>We regret the inconvenience caused to you.</s>
        </p>
      </div>
      <div className={s.sheet}>
        <small>Second try, after feedback</small>
        <p className={s.big}>{p.quote}</p>
      </div>
    </>
  ),
};

/** Eight things one applicant did, one at a time, each with its level and the reason. */
export function EvidenceViewer() {
  /* A call is the clearest start, but on small screens the row of tabs starts at the left, so the first one is open. */
  const row = useMedia("(max-width: 960px)");
  const [picked, setPicked] = useState<number | null>(null);
  const open = picked ?? (row ? 0 : 3);
  const { tab } = useTabs(pieces.length, open, setPicked, "evidence");
  return (
    <div className={s.viewer}>
      <div role="tablist" aria-label="What Neha did" className={s.list}>
        {pieces.map((p, i) => (
          <button key={p.task} {...tab(i)}>
            <Icon name={icons[p.form]} className="size-5" />
            {p.task}
            <span>{p.length ?? p.label}</span>
          </button>
        ))}
      </div>
      {/* All eight share one place, so the page never moves when another opens. */}
      <div role="tabpanel" id="evidence-panel" aria-labelledby={`evidence-tab-${open}`} tabIndex={0} className={s.panel}>
        {pieces.map((p, i) => (
          <article key={p.task} className={cn(s.piece, i === open && s.open)}>
            <header>
              <span className={s.kind}>
                <Icon name={icons[p.form]} />
              </span>
              <div>
                <h3>{p.task}</h3>
                <small>{p.label}</small>
              </div>
              <span>Neha K.</span>
            </header>
            <div className={s.work}>{work[p.task](p)}</div>
            <footer>
              <b>{p.shows}</b>
              <span className={s.level}>
                <span aria-hidden>
                  {levels.map((l, n) => (
                    <i key={l} data-on={n <= levels.indexOf(p.level) || undefined} />
                  ))}
                </span>
                {p.level}
              </span>
              <p>{p.why}</p>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
