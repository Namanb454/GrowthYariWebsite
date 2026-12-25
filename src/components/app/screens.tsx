/**
 * Five screens of the product, each drawn from the time `t` in its clip (in seconds).
 * Past the end of the clip a screen shows its finished state. All people, companies and numbers are samples.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { clamp, mix, mmss, smooth } from "@/lib/math";
import { loudness, speak } from "@/lib/voice";
import { Icon } from "./Icon";
import { Avatar, CallControls, Enter, MatchDot, Swap, clicking, type Match } from "./parts";
import s from "./app.module.css";

export type ScreenProps = { t: number };
/** Where the cursor goes: the time it arrives, the data-cursor it goes to, and whether it clicks. */
export type CursorStep = [at: number, target: string, click?: boolean];
export type Clip = { length: number; menu: string; solo?: boolean; cursor: CursorStep[]; Screen: (p: ScreenProps) => ReactNode };

const tick = <Icon name="check" />;
const pink = "#ffd0d7";

/* ---------- 1. Hiring Thesis ---------- */

const jobPost =
  "Inside sales, hair care. 50 openings in Pune. Call people who clicked our ad, understand what they need, answer price questions and close the order. Hindi and English.";
const needs: { name: string; level: "Essential" | "Preferred" | "Trainable"; raised?: boolean }[] = [
  { name: "Handles objections", level: "Essential" },
  { name: "Listens before pitching", level: "Essential" },
  { name: "Asks for the sale", level: "Preferred", raised: true },
  { name: "Writes clear follow-ups", level: "Preferred" },
  { name: "Knows the product", level: "Trainable" },
];
const levelTone = { Essential: s.essential, Preferred: s.preferred, Trainable: s.trainable };

function ThesisScreen({ t }: ScreenProps) {
  const typed = Math.max(0, Math.floor((t - 0.5) * 62));
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Hiring Thesis</small>
          <p className={s.title}>What a good hire looks like</p>
        </div>
        <Swap t={t} at={7.2} from="Approve" to={<>{tick}Approved</>} className={cn(s.button, s.big)} cursor="approve" />
      </div>
      <div className={s.split}>
        <div className={s.card}>
          <p className={s.label}>Job post</p>
          <p data-cursor="post" className={cn(s.typed, typed < jobPost.length && s.typing)}>
            {jobPost.slice(0, typed)}
          </p>
          <span data-cursor="draft" className={cn(s.aiButton, clicking(t, 3.6) && s.pressed)}>
            <Icon name="spark" />
            Draft skills with AI
          </span>
        </div>
        <div className={s.card}>
          <p className={s.label}>What they need to be good at</p>
          <ul className={s.needs}>
            {needs.map((n, i) => (
              <Enter key={n.name} as="li" t={t} at={4 + i * 0.22}>
                <span>{n.name}</span>
                {n.raised ? (
                  <Swap
                    t={t}
                    at={6}
                    cursor="raise"
                    className={cn(s.pill, t >= 6 ? s.essential : s.preferred)}
                    from="Preferred"
                    to="Essential"
                  />
                ) : (
                  <span className={cn(s.pill, levelTone[n.level])}>{n.level}</span>
                )}
              </Enter>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/* ---------- 2. Invites ---------- */

const pipeline = [
  { name: "Invited", n: 186, at: 4.6, color: "#b7b7bf" },
  { name: "Started the test", n: 141, at: 5.3, color: "var(--color-app-blue)" },
  { name: "Finished", n: 112, at: 6, color: "var(--color-app-violet)" },
  { name: "Shortlisted", n: 11, at: 6.7, color: "var(--color-app-green)" },
];

function InviteScreen({ t }: ScreenProps) {
  return (
    <>
      <div className={s.top}>
        <div data-cursor="title">
          <small>Invites</small>
          <p className={s.title}>Inside sales, Pune</p>
        </div>
      </div>
      <div className={s.split}>
        <div className={s.stack}>
          <div className={s.card}>
            <p className={s.label}>Share one link</p>
            <div className={s.field}>
              <Icon name="link" />
              <span>growthyari.com/j/x7Kp2</span>
              <Swap t={t} at={1.7} from="Copy" to="Copied" className={s.button} cursor="copy" />
            </div>
            <p className={cn(s.quiet, s.wideOnly)}>Put it on WhatsApp, your job post or your careers page.</p>
          </div>
          <div className={s.card}>
            <p className={s.label}>Or upload your list</p>
            <Enter t={t} at={2.6}>
              <div data-cursor="file" className={cn(s.field, s.upload)}>
                <Icon name="file" />
                <span>
                  sales-applicants.csv
                  <small>186 people found</small>
                </span>
                <Icon name="check" className="size-[18px] text-app-green" />
              </div>
            </Enter>
            <Swap t={t} at={4.4} from="Send 186 invites" to={<>{tick}186 invites sent</>} className={cn(s.button, s.big)} cursor="send" />
          </div>
        </div>
        <div className={s.card}>
          <p className={s.label}>Pipeline, one week later</p>
          <ul data-cursor="pipeline" className={s.bars}>
            {pipeline.map((p) => (
              <li key={p.name}>
                <div>
                  <span>{p.name}</span>
                  <b>{Math.round(mix(0, p.n, smooth(p.at, p.at + 1.1, t)))}</b>
                </div>
                <span className={s.track}>
                  <span style={{ width: t >= p.at ? `${(p.n / 186) * 100}%` : 0, background: p.color }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

/* ---------- 3. The applicant's call ---------- */

const opening = speak([{ who: 0, text: "₹349 for hair oil? I get coconut oil for ₹120." }]);
const captions: { mine: boolean; text: string; at: number }[] = [
  { mine: false, text: "₹349 for hair oil? I get coconut oil for ₹120.", at: 1 },
  { mine: true, text: "That’s fair. How long have you been using coconut oil?", at: 3.4 },
  { mine: false, text: "Years. And my hair still falls.", at: 5.8 },
  { mine: true, text: "So the price isn’t the real worry.", at: 7.6 },
];

function CallScreen({ t }: ScreenProps) {
  const herTurn = t < 3.2 || (t > 5.6 && t < 7.3);
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Task 4 of 8</small>
          <p className={s.title}>Objection handling</p>
        </div>
        <span className={cn(s.pill, s.violet)}>Applicant’s screen</span>
      </div>
      <div className={s.split}>
        <div className={s.call}>
          <small>{mmss(312 - Math.min(t, 10))} left</small>
          <span className={s.face} style={{ "--loud": herTurn ? loudness(opening, (t % 5.6) - 0.9).toFixed(2) : 0 } as React.CSSProperties} aria-hidden>
            RK
          </span>
          <strong>Rekha</strong>
          <p>{herTurn ? "Rekha is speaking" : "Listening: your turn"}</p>
          <CallControls />
        </div>
        <div className={cn(s.card, s.captions)}>
          <p className={s.label}>Live captions</p>
          {captions.map((c) => (
            <Enter key={c.text} as="p" t={t} at={c.at} className={cn(s.line, c.mine && s.mine)}>
              <small>{c.mine ? "You" : "Rekha"}</small>
              {c.text}
            </Enter>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------- 4. Applicants ---------- */

const people: { name: string; city: string; color: string; matches: Match[] }[] = [
  { name: "Neha K.", city: "Pune", color: pink, matches: ["direct", "direct", "transferable", "direct"] },
  { name: "Arjun M.", city: "Nashik", color: "#d5e8fb", matches: ["direct", "transferable", "direct", "needs"] },
  { name: "Sana R.", city: "Mumbai", color: "#dcd4fb", matches: ["direct", "direct", "transferable", "transferable"] },
  { name: "Vikram T.", city: "Pune", color: "#ffe2c9", matches: ["missing", "needs", "transferable", "missing"] },
  { name: "Farhan A.", city: "Nagpur", color: "#ececee", matches: [] },
];
const quickLook: { name: string; match: Match; why: string }[] = [
  { name: "Handles objections", match: "direct", why: "Asked a question first" },
  { name: "Listens before pitching", match: "direct", why: "Found the real worry" },
  { name: "Asks for the sale", match: "transferable", why: "Offered, but softly" },
  { name: "Speaks clearly", match: "direct", why: "Clear in both languages" },
];

function ApplicantsScreen({ t }: ScreenProps) {
  const moved = t >= 5.6;
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Applicants</small>
          <p className={s.title}>Inside sales, Pune</p>
        </div>
      </div>
      <div data-cursor="tiles" className={s.tiles}>
        <div className={s.orange}>
          To review<b>{moved ? 23 : 24}</b>
        </div>
        <div className={s.green}>
          Shortlisted<b>{moved ? 12 : 11}</b>
        </div>
        <div className={cn(s.violet, s.wideOnly)}>
          Interview requested<b>6</b>
        </div>
        <div className={cn(s.blue, s.wideOnly)}>
          Still in assessment<b>29</b>
        </div>
      </div>
      <div className={s.board}>
        <div className={cn(s.card, s.table)}>
          <div className={cn(s.row, s.head)}>
            <span>Applicant</span>
            <span>Status</span>
            <span>Must-haves</span>
          </div>
          {people.map((p, i) => (
            <div key={p.name} className={cn(s.row, i === 0 && t >= 2.4 && s.picked)}>
              <span data-cursor={i === 0 ? "first" : undefined} className={s.person}>
                <Avatar name={p.name} color={p.color} />
                <span>
                  {p.name}
                  <small>{p.city}</small>
                </span>
              </span>
              {i === 0 ? (
                <Swap t={t} at={5.6} from="To review" to="Shortlisted" className={cn(s.pill, moved ? s.green : s.orange)} />
              ) : (
                <span className={cn(s.pill, p.matches.length ? s.orange : s.blue)}>{p.matches.length ? "To review" : "In assessment"}</span>
              )}
              <span className={s.dots}>{p.matches.length ? p.matches.map((m, j) => <MatchDot key={j} match={m} />) : <small>Not scored yet</small>}</span>
            </div>
          ))}
        </div>
        <Enter t={t} at={2.6} className={cn(s.card, s.look)}>
          <div className={s.person}>
            <Avatar name="Neha K." color={pink} />
            <span>
              Neha K.<small>Inside sales, Pune</small>
            </span>
          </div>
          <ul>
            {quickLook.map((q, i) => (
              <li key={q.name} data-cursor={i === 1 ? "reason" : undefined}>
                <MatchDot match={q.match} />
                <span>
                  {q.name}
                  <small>{q.why}</small>
                </span>
              </li>
            ))}
          </ul>
          <Swap t={t} at={5.5} from="Shortlist" to={<>{tick}Shortlisted</>} className={cn(s.button, s.big)} cursor="shortlist" />
        </Enter>
      </div>
    </>
  );
}

/* ---------- 5. Evidence ---------- */

function EvidenceScreen({ t }: ScreenProps) {
  const played = clamp((t - 1.7) * 0.16);
  return (
    <>
      <div className={s.top}>
        <div data-cursor="who" className={s.person}>
          <Avatar name="Neha K." color={pink} />
          <span>
            <span className={cn(s.title, "block")}>Neha K.</span>
            <small>Inside sales, Pune</small>
          </span>
        </div>
        <Swap t={t} at={7.3} from="Request interview" to={<>{tick}Interview requested</>} className={cn(s.button, s.big)} cursor="request" />
      </div>
      <div className={s.split}>
        <div className={s.card}>
          <p className={s.label}>Task 4. Objection handling</p>
          <div className={s.player}>
            <span data-cursor="play" className={cn(s.go, clicking(t, 1.6) && s.pressed)}>
              <Icon name="play" />
            </span>
            <span className={s.scrub}>
              <span style={{ width: `${played * 100}%` }} />
            </span>
            <small>{mmss(played * 278)} / 4:38</small>
          </div>
          <div className={s.transcript}>
            <p>
              <small>Customer</small>₹349 for hair oil? I get coconut oil for ₹120.
            </p>
            <p>
              <small>Neha</small>
              <mark data-cursor="quote" className={cn(s.quote, t >= 3 && s.lit)}>
                That’s fair. How long have you been using coconut oil?
              </mark>
            </p>
            <p>
              <small>Customer</small>Years. And my hair still falls.
            </p>
            <p className={s.wideOnly}>
              <small>Neha</small>So the price isn’t the real worry.
            </p>
          </div>
        </div>
        <Enter t={t} at={3.6} className={s.card}>
          <p className={s.label}>Why this level</p>
          <div className={s.level}>
            <b>Strong</b>
            <span aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>
          <blockquote data-cursor="said" className={s.said}>
            “How long have you been using coconut oil?”
          </blockquote>
          <p className={s.quiet}>Accepted the worry about price, then asked a question that found the real problem.</p>
          <p className={s.quiet}>AI-scored, checked twice. You decide.</p>
        </Enter>
      </div>
    </>
  );
}

export const clips = {
  thesis: { length: 9.4, menu: "Hiring Thesis", Screen: ThesisScreen, cursor: [[0.2, "post"], [3.6, "draft", true], [6, "raise", true], [7.2, "approve", true]] },
  invite: { length: 9.4, menu: "Invites", Screen: InviteScreen, cursor: [[0.2, "title"], [1.7, "copy", true], [2.7, "file"], [4.4, "send", true], [6.4, "pipeline"]] },
  call: { length: 10.4, menu: "", solo: true, Screen: CallScreen, cursor: [] },
  applicants: { length: 9.6, menu: "Applicants", Screen: ApplicantsScreen, cursor: [[0.2, "tiles"], [2.4, "first", true], [4, "reason"], [5.5, "shortlist", true]] },
  evidence: { length: 10.2, menu: "Applicants", Screen: EvidenceScreen, cursor: [[0.2, "who"], [1.6, "play", true], [3.2, "quote"], [5, "said"], [7.3, "request", true]] },
} satisfies Record<string, Clip>;
export type ClipName = keyof typeof clips;
