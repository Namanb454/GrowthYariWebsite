/**
 * Four still pictures of the product, laid out like the real employer screens.
 * All people, companies and numbers are samples, and they agree from one screen to the next.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { tasks } from "@/lib/tasks";
import { Icon, type IconName } from "@/components/app/Icon";
import { Avatar, MatchDot, type Match } from "@/components/app/parts";
import { LogoMark } from "@/components/ui/Logo";
import { Player } from "./Player";
import s from "./hire.module.css";

const pink = "#ffd0d7";
const toReview = 47;

function Chip({ tone, children }: { tone: "green" | "orange" | "blue" | "violet"; children: ReactNode }) {
  return <span className={cn(s.chip, s[tone])}>{children}</span>;
}

function Person({ name, note, color, big }: { name: string; note: string; color: string; big?: boolean }) {
  return (
    <span className={s.person}>
      <Avatar name={name} color={color} small={!big} />
      <span>
        <b>{name}</b>
        <small>{note}</small>
      </span>
    </span>
  );
}

const menu: { name: string; icon: IconName }[] = [
  { name: "Overview", icon: "home" },
  { name: "Jobs", icon: "job" },
  { name: "Applicants", icon: "users" },
  { name: "Hiring Thesis", icon: "target" },
  { name: "Company Round", icon: "chat" },
  { name: "Invites", icon: "send" },
];

export function Sidebar({ active }: { active: string }) {
  return (
    <div className={s.side} aria-hidden>
      <div className={s.brand}>
        <LogoMark className="size-6.5" />
        GrowthYari
      </div>
      <div className={s.company}>
        <Avatar name="Kesh Hair" color="#d5f1e5" small />
        <span>
          <b>Kesh Hair Care</b>
          <small>Sample company</small>
        </span>
      </div>
      <small>Hiring</small>
      {menu.map((m) => (
        <span key={m.name} className={cn(s.item, m.name === active && s.active)}>
          <Icon name={m.icon} className="size-4" />
          {m.name}
          {m.name === "Applicants" && <em>{toReview}</em>}
        </span>
      ))}
      <small>Open jobs</small>
      <span className={s.item}>
        <i style={{ background: "var(--color-app-blue)" }} />
        Inside sales
      </span>
      <span className={s.item}>
        <i style={{ background: "var(--color-app-green)" }} />
        Field sales
      </span>
    </div>
  );
}

/* ---------- 1. Hiring Thesis ---------- */

const mustHaves: { name: string; match: Match; why: string }[] = [
  { name: "Handles objections", match: "direct", why: "Asked a question that found the real problem." },
  { name: "Listens before pitching", match: "direct", why: "Asked before pitching." },
  { name: "Asks for the sale", match: "transferable", why: "Offered a time, not the order." },
  { name: "Speaks clearly", match: "direct", why: "Clear, with a real example." },
];

export function ThesisScreen() {
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Hiring Thesis</small>
          <p className={s.title}>What a good hire looks like</p>
        </div>
        <span className={s.button}>Approved</span>
      </div>
      <div className={s.half}>
        <div className={s.card}>
          <p className={s.label}>Your job post</p>
          <p className={s.post}>Inside sales, hair care. 50 openings in Pune. Call people who clicked our ad, understand what they need, answer price questions and close the order. Hindi and English.</p>
          <div className={s.chips}>
            <Chip tone="blue">Phone sales</Chip>
            <Chip tone="violet">Hindi and English</Chip>
            <Chip tone="green">50 openings</Chip>
          </div>
        </div>
        <div className={s.card}>
          <p className={s.label}>What they need to be good at</p>
          <ul className={s.skills}>
            {mustHaves.map((m) => (
              <li key={m.name}>
                {m.name}
                <em>Essential</em>
              </li>
            ))}
            <li>
              Writes clear follow-ups
              <em data-level="preferred">Preferred</em>
            </li>
            <li>
              Knows the product
              <em data-level="trainable">Trainable</em>
            </li>
          </ul>
        </div>
      </div>
      <div className={s.link}>
        <Icon name="link" />
        <span>growthyari.com/j/x7Kp2</span>
        <Chip tone="green">Sent to 400 people</Chip>
      </div>
    </>
  );
}

/* ---------- 2. The applicant's call ---------- */

const call = [
  { mine: false, text: "₹349 for hair oil? I get coconut oil for ₹120." },
  { mine: true, text: "That’s fair. How long have you been using coconut oil?" },
  { mine: false, text: "Years. And my hair still falls." },
  { mine: true, text: "So the price isn’t the real worry." },
];

export function CallScreen() {
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Applicant’s screen</small>
          <p className={s.title}>Task 4 of 8</p>
        </div>
        <Chip tone="violet">Objection handling</Chip>
      </div>
      <div className={s.half}>
        <ul className={cn(s.card, s.tasks)}>
          {tasks.map((t, i) => (
            <li key={t.name} data-state={i < 3 ? "done" : i === 3 ? "now" : undefined}>
              <span className={s.mark}>
                <Icon name={i < 3 ? "check" : "minus"} />
              </span>
              {t.name}
              <small>{t.minutes} min</small>
            </li>
          ))}
        </ul>
        <div className={s.call}>
          <div className={s.caller}>
            <i aria-hidden>RK</i>
            <span>
              <b>Rekha</b>
              <small>AI customer. 5:02 left</small>
            </span>
          </div>
          <div className={s.talk}>
            {call.map((c) => (
              <p key={c.text} data-mine={c.mine || undefined}>
                {c.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- 3. Applicants ---------- */

const tiles = [
  { name: "To review", n: toReview, tone: s.orange },
  { name: "Shortlisted", n: 3, tone: s.green },
  { name: "Interview requested", n: 2, tone: s.violet },
  { name: "Not selected", n: 4, tone: s.pink },
  { name: "Still in assessment", n: 62, tone: s.blue },
];
const status = { review: { label: "To review", tone: "orange" }, short: { label: "Shortlisted", tone: "green" }, test: { label: "In assessment", tone: "blue" } } as const;
const people: { name: string; city: string; color: string; job: string; status: keyof typeof status; matches: Match[] }[] = [
  { name: "Neha K.", city: "Pune", color: pink, job: "Inside sales", status: "review", matches: mustHaves.map((m) => m.match) },
  { name: "Arjun M.", city: "Nashik", color: "#d3e6fb", job: "Inside sales", status: "review", matches: ["direct", "transferable", "direct", "needs"] },
  { name: "Sana R.", city: "Mumbai", color: "#dcd4fb", job: "Inside sales", status: "short", matches: ["direct", "direct", "transferable", "transferable"] },
  { name: "Vikram T.", city: "Pune", color: "#ffe2c9", job: "Inside sales", status: "review", matches: ["missing", "needs", "transferable", "missing"] },
  { name: "Priya D.", city: "Nagpur", color: "#fff0cc", job: "Field sales", status: "test", matches: [] },
  { name: "Imran S.", city: "Pune", color: "#d5f1e5", job: "Field sales", status: "test", matches: [] },
];

export function ListScreen() {
  return (
    <>
      <div className={s.top}>
        <div>
          <small>Hiring</small>
          <p className={s.title}>Applicants</p>
        </div>
        <span className={s.button}>Invite applicants</span>
      </div>
      <div className={s.jobs}>
        <span>All jobs 118</span>
        <span>
          <i style={{ background: "var(--color-app-blue)" }} />
          Inside sales 96
        </span>
        <span>
          <i style={{ background: "var(--color-app-green)" }} />
          Field sales 22
        </span>
      </div>
      <div className={s.tiles}>
        {tiles.map((t) => (
          <div key={t.name} className={t.tone}>
            {t.name}
            <b>{t.n}</b>
          </div>
        ))}
      </div>
      <div className={s.board}>
        <div className={cn(s.card, s.table)}>
          <div className={cn(s.row, s.head)}>
            <span>Applicant</span>
            <span>Job</span>
            <span>Status</span>
            <span>Essentials</span>
          </div>
          {people.map((p, i) => (
            <div key={p.name} className={cn(s.row, i === 0 && s.picked)}>
              <Person name={p.name} note={p.city} color={p.color} />
              <span>{p.job}</span>
              <Chip tone={status[p.status].tone}>{status[p.status].label}</Chip>
              {p.matches.length ? (
                <span className={s.dots}>
                  {p.matches.map((m, j) => (
                    <MatchDot key={j} match={m} className={s.match} />
                  ))}
                </span>
              ) : (
                <small>Not scored</small>
              )}
            </div>
          ))}
        </div>
        <div className={cn(s.card, s.look)}>
          <small>Quick look</small>
          <Person name="Neha K." note="Inside sales, Pune" color={pink} big />
          <ul>
            {mustHaves.map((m) => (
              <li key={m.name}>
                <MatchDot match={m.match} className={s.match} />
                <span>
                  <b>{m.name}</b>
                  <small>{m.why}</small>
                </span>
              </li>
            ))}
          </ul>
          <span className={cn(s.button, s.quiet)}>Open full evidence</span>
        </div>
      </div>
    </>
  );
}

/* ---------- 4. One applicant ---------- */

const shared: { name: string; icon: IconName }[] = [
  { name: "Introduction", icon: "video" },
  { name: "Customer discovery", icon: "phone" },
  { name: "Objection handling", icon: "phone" },
  { name: "Following up", icon: "chat" },
];
const answer = "That’s fair. How long have you been using coconut oil?";

export function PersonScreen() {
  return (
    <>
      <small>Applicants / Inside sales / Neha K.</small>
      <div className={s.top}>
        <Person name="Neha K." note="Inside sales, Pune" color={pink} big />
        <div className={s.buttons}>
          <span className={cn(s.button, s.quiet)}>Shortlist</span>
          <span className={s.button}>Request interview</span>
        </div>
      </div>
      <div className={s.profile}>
        <div>
          <div className={s.score}>
            Essentials matched
            <b>4 of 4</b>
            <p aria-hidden>
              <i />
              <i />
            </p>
            <small>3 direct, 1 transferable</small>
          </div>
          <div className={cn(s.card, s.facts)}>
            <b>Essential skills</b>
            {mustHaves.map((m) => (
              <div key={m.name}>
                <MatchDot match={m.match} className={s.match} />
                {m.name}
              </div>
            ))}
          </div>
          <div className={cn(s.card, s.facts, s.shared)}>
            <b>Tasks shared</b>
            {shared.map((t) => (
              <div key={t.name}>
                <Icon name={t.icon} className="size-4" />
                {t.name}
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className={s.card}>
            <div className={s.task}>
              <span className={s.kind}>
                <Icon name="phone" />
              </span>
              <span>
                <b>Task 4. Objection handling</b>
                <small>Finished yesterday, 9:12 pm</small>
              </span>
              <Chip tone="green">Direct</Chip>
            </div>
            <p className={s.why}>Accepted the worry about price, then asked a question that found the real problem.</p>
            <Player words={answer} at="1:16" length="4:38" />
            <div className={s.transcript}>
              <p>
                <small>Customer</small>₹349 for hair oil? I get coconut oil for ₹120.
              </p>
              <p>
                <small>Neha</small>
                <mark>{answer}</mark>
              </p>
              <p>
                <small>Customer</small>Years. And my hair still falls.
              </p>
            </div>
            <div className={s.level}>
              <b>Handles objections</b>
              <span aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
              <Chip tone="green">Strong</Chip>
              <small>AI-scored, checked twice</small>
            </div>
          </div>
          <div className={s.card}>
            <div className={s.task}>
              <span className={s.kind}>
                <Icon name="phone" />
              </span>
              <span>
                <b>Task 2. Customer discovery</b>
                <small>“Before I suggest anything, what have you tried so far?”</small>
              </span>
              <Chip tone="violet">Competent</Chip>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
