"use client";

import { useRef, useState } from "react";
import {
  ArrowLeftRight,
  Bell,
  Briefcase,
  Bot,
  Building2,
  CalendarPlus,
  Check,
  ChevronRight,
  CircleHelp,
  EyeOff,
  Hourglass,
  IndianRupee,
  LayoutDashboard,
  Lock,
  Menu,
  MessageSquareText,
  MessagesSquare,
  Minus,
  Moon,
  Phone,
  Play,
  Search,
  Send,
  Settings,
  Sparkles,
  Target,
  Users,
  UsersRound,
  Video,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { applicants, jobs, mustHaves, type Applicant, type Missing, type Proof, type Status } from "@/lib/applicants";
import type { Level } from "@/lib/evidence";
import { clamp, mmss } from "@/lib/math";
import { useClip, useOnScreen } from "@/lib/motion";
import { loudness, speak } from "@/lib/voice";
import type { Match } from "@/components/app/parts";
import { LogoMark } from "@/components/ui/Logo";
import s from "./product.module.css";

/* The employer's screens, laid out like the product: the sidebar, the Applicants page, and one applicant's page. */

const BARS = 48;
const LOOK = 4.2; // seconds the demo stays on the Applicants page
const READ = 2.4; // seconds to read the reason before the demo moves on

const levels: Level[] = ["Limited", "Emerging", "Competent", "Strong"];
const levelTone: Record<Level, string> = { Strong: s.green, Competent: s.violet, Emerging: s.blue, Limited: s.orange };
const forms: Record<Proof["form"], { icon: LucideIcon; tone: string }> = {
  call: { icon: Phone, tone: s.blue },
  video: { icon: Video, tone: s.violet },
  message: { icon: MessageSquareText, tone: s.amber },
};
const matchInfo: Record<Match, { icon: LucideIcon; label: string; tone: string; bar: string }> = {
  direct: { icon: Check, label: "Direct", tone: s.green, bar: "#fff" },
  transferable: { icon: ArrowLeftRight, label: "Transferable", tone: s.blue, bar: "#7ff0c6" },
  needs: { icon: CircleHelp, label: "Needs assessment", tone: s.amber, bar: "#a594f0" },
  missing: { icon: Minus, label: "Missing", tone: s.orange, bar: "#f76b15" },
};
const matchOrder: Match[] = ["direct", "transferable", "needs", "missing"];
const tiles: { id: Status; label: string; badge?: string; tone: string; badgeTone?: string }[] = [
  { id: "review", label: "To review", tone: s.orange },
  { id: "shortlisted", label: "Shortlisted", tone: s.green },
  { id: "interview", label: "Interview requested", tone: s.violet },
  { id: "rejected", label: "Not selected", tone: s.pink, badgeTone: s.gray },
  { id: "assessing", label: "Still in assessment", badge: "Taking assessment", tone: s.blue },
];
const jobDots = ["#3e8ede", "#00a676"];
const nav: { label: string; items: { icon: LucideIcon; label: string; badge?: string; tone?: string }[] }[] = [
  {
    label: "Hiring",
    items: [
      { icon: LayoutDashboard, label: "Overview" },
      { icon: Briefcase, label: "Jobs", badge: String(jobs.length), tone: s.gray },
      { icon: UsersRound, label: "Applicants" },
      { icon: Target, label: "Hiring Thesis", badge: "2/3", tone: s.violet },
      { icon: MessagesSquare, label: "Company Round" },
      { icon: Send, label: "Invites" },
    ],
  },
  {
    label: "Manage",
    items: [
      { icon: Building2, label: "Company" },
      { icon: Users, label: "Team" },
      { icon: IndianRupee, label: "Credits" },
      { icon: Settings, label: "Account" },
    ],
  },
];

const isProof = (p?: Proof | Missing): p is Proof => !!p && "turns" in p;
const reason = (p: Proof | Missing) => (isProof(p) ? p.why : "Not shared, so there is no level yet.");
const firstName = (a: Applicant) => a.name.split(" ")[0];
/** The tasks this applicant has shared, each with the first skill it proves. */
const shared = (a: Applicant) => {
  const seen = new Map<string, number>();
  a.proof.forEach((p, i) => isProof(p) && !seen.has(p.task) && seen.set(p.task, i));
  return [...seen].map(([task, skill]) => ({ task, skill }));
};
const taskCount = (a: Applicant) => `${shared(a).length} ${shared(a).length === 1 ? "task" : "tasks"}`;
const voices = applicants.map((a) => a.proof.map((p) => (isProof(p) ? speak(p.turns) : null)));
const shapes = voices.map((row) => row.map((v) => v && Array.from({ length: BARS }, (_, i) => Math.round(14 + loudness(v, ((i + 0.5) / BARS) * v.length) * 86))));

function Person({ who, big }: { who: Applicant; big?: boolean }) {
  return (
    <span className={cn(s.avatar, s[who.tone], big && s.big)} aria-hidden>
      {who.name[0]}
      {who.name.split(" ")[1][0]}
    </span>
  );
}
function Dot({ match, skill }: { match: Match; skill?: string }) {
  const { icon: Mark, label, tone } = matchInfo[match];
  return (
    <span className={cn(s.dot, tone)} {...(skill ? { role: "img", "aria-label": `${skill}: ${label}` } : { "aria-hidden": true })}>
      <Mark strokeWidth={2.5} />
    </span>
  );
}
function MatchChip({ match }: { match: Match }) {
  const { icon: Mark, label, tone } = matchInfo[match];
  return (
    <span className={cn(s.chip, tone)}>
      <Mark strokeWidth={2.5} aria-hidden />
      {label}
    </span>
  );
}
function StatusBadge({ status }: { status: Status }) {
  const t = tiles.find((x) => x.id === status)!;
  return <span className={cn(s.chip, t.badgeTone ?? t.tone)}>{t.badge ?? t.label}</span>;
}

/** One answer: what it showed, the recording, the words, and the level. Placed as in the product's evidence card. */
function EvidenceCard({ proof: p, skill, voice, shape, name, t, running, onPlay }: { proof: Proof; skill: string; voice: ReturnType<typeof speak>; shape: number[]; name: string; t: number; running: boolean; onPlay: () => void }) {
  const spoken = p.form !== "message";
  const now = Math.min(t, voice.length);
  const [start, end] = voice.spans[p.quote];
  const lit = clamp((t - start) / (end - start));
  const { icon: Kind, tone } = forms[p.form];
  return (
    <article className={cn(s.card, s.open)}>
      <header>
        <span className={cn(s.kind, tone)}>
          <Kind aria-hidden />
        </span>
        <span>
          <b>{p.task}</b>
          <small>Submitted today</small>
        </span>
        <MatchChip match={p.match} />
      </header>
      <div className={s.highlights}>
        <small>
          <Sparkles aria-hidden /> Highlights
        </small>
        <p>{p.why}</p>
      </div>
      {spoken && (
        <div className={s.player}>
          <button type="button" onClick={onPlay} aria-label={running ? "Pause this moment" : "Play this moment"}>
            {running ? <i aria-hidden /> : <Play aria-hidden />}
          </button>
          <span className={s.wave} aria-hidden>
            {shape.map((h, i) => (
              <i key={i} className={cn((i + 0.5) / BARS <= now / voice.length && s.heard)} style={{ height: `${h}%` }} />
            ))}
          </span>
          <time>
            {mmss(p.from + now)} / {mmss(p.length)}
          </time>
        </div>
      )}
      <div className={cn(s.words, !spoken && s.written)}>
        {p.turns.map((turn, i) => (
          <p key={turn.text} style={{ opacity: !spoken || t >= voice.spans[i][0] - 0.15 ? 1 : 0.32 }}>
            {spoken && <small className={cn(turn.who === 1 && s.speaker)}>{turn.who ? name : "Customer"}</small>}
            <span>{i === p.quote ? <mark style={{ backgroundSize: `${lit * 100}% 100%` }}>{turn.text}</mark> : turn.text}</span>
          </p>
        ))}
      </div>
      <footer>
        <b>{skill}</b>
        <span className={s.meter} aria-hidden>
          {levels.map((l, i) => (
            <i key={l} className={cn(i <= levels.indexOf(p.level) && levelTone[p.level])} />
          ))}
        </span>
        <span className={cn(s.chip, levelTone[p.level])}>{p.level}</span>
        <small>
          <Bot aria-hidden /> AI-scored, checked twice
        </small>
      </footer>
    </article>
  );
}

/** The product, ready to use. Until the visitor touches it, it opens one applicant and shows each must-have by itself. */
export function ProductWindow() {
  const box = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(box, 0.25);
  const [page, setPage] = useState<"list" | "person">("list");
  const [who, setWho] = useState(0);
  const [skill, setSkill] = useState(0);
  const [status, setStatus] = useState(applicants.map((a) => a.status));
  const [job, setJob] = useState<number | null>(null);
  const [tile, setTile] = useState<Status | null>(null);
  const [demo, setDemo] = useState(true);
  const [playing, setPlaying] = useState(true);

  const person = applicants[who];
  const first = firstName(person);
  const proof = person.proof[skill];
  const voice = voices[who][skill];
  const shape = shapes[who][skill];
  const { t, still, seek } = useClip(page === "list" ? LOOK : (voice?.length ?? 0) + READ, seen && playing && (demo || page === "person"), (restart) => {
    if (!demo) return setPlaying(false);
    if (page === "list") {
      setPage("person");
      restart(0);
    } else if (skill < mustHaves.length - 1) {
      setSkill(skill + 1);
      restart(0);
    } else {
      setDemo(false);
      setPlaying(false);
    }
  });

  const touch = () => setDemo(false);
  /** Shows the other page from its top, also when the visitor is far down a tall window on a phone. */
  const turn = (next: "list" | "person") => {
    if (next !== page && box.current && box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView();
    setPage(next);
  };
  const look = (i: number) => {
    touch();
    setWho(i);
    setSkill(0);
  };
  const open = (next: number) => {
    touch();
    turn("person");
    setSkill(next);
    setPlaying(true);
    seek(0);
  };
  const back = (nextJob: number | null) => {
    touch();
    turn("list");
    setJob(nextJob);
    setTile(null);
    if (nextJob !== null && person.job !== nextJob) look(applicants.findIndex((a) => a.job === nextJob));
  };
  const mark = (next: Status) => {
    touch();
    setStatus(status.map((x, i) => (i === who ? (x === next ? "review" : next) : x)));
  };

  const over = !voice || t >= voice.length;
  const running = playing && !over && !still;
  const now = status[who];
  const scored = person.proof.length > 0;
  const inJob = applicants.map((a, i) => ({ a, i })).filter(({ a }) => job === null || a.job === job);
  const rows = inJob.filter(({ i }) => !tile || status[i] === tile);
  const counts = matchOrder.map((m) => ({ m, n: person.proof.filter((p) => p.match === m).length }));
  const hits = counts[0].n + counts[1].n;
  const hidden = person.proof.filter((p) => !isProof(p)).map((p) => p.task);
  const listed = now === "shortlisted";
  const pressing = demo && !still && page === "list" && t > LOOK - 0.7;

  return (
    <div ref={box} role="group" aria-label="GrowthYari product, sample you can use" className={s.app}>
      <aside className={s.side}>
        <div className={s.brand}>
          <LogoMark className={s.mark} />
          <b>GrowthYari</b>
          <span aria-hidden>
            <Moon />
          </span>
          <span aria-hidden>
            <Bell />
          </span>
        </div>
        <div className={s.company}>
          <span aria-hidden>YC</span>
          <span>
            <small>Company</small>
            <b>Your company</b>
          </span>
        </div>
        {nav.map((group) => (
          <div key={group.label} className={s.nav}>
            <small>{group.label}</small>
            {group.items.map(({ icon: Mark, label, badge, tone }) =>
              label === "Applicants" ? (
                <button key={label} type="button" aria-current="page" onClick={() => back(null)}>
                  <Mark strokeWidth={1.8} aria-hidden />
                  {label}
                  <em className={s.orange}>{status.filter((x) => x === "review").length}</em>
                </button>
              ) : (
                <span key={label}>
                  <Mark strokeWidth={1.8} aria-hidden />
                  {label}
                  {badge && <em className={tone}>{badge}</em>}
                </span>
              ),
            )}
          </div>
        ))}
        <div className={cn(s.nav, s.jobs)}>
          <small>Open jobs</small>
          {jobs.map((name, i) => (
            <button key={name} type="button" onClick={() => back(i)}>
              <i style={{ background: jobDots[i] }} aria-hidden />
              {name}
            </button>
          ))}
        </div>
        <div className={s.me}>
          <span aria-hidden>You</span>
          <span>
            <b>You</b>
            <small>Company admin</small>
          </span>
        </div>
      </aside>

      <div className={s.bar} aria-hidden>
        <Menu />
        <LogoMark className={s.mark} />
        <b>GrowthYari</b>
        <Bell />
        <span>You</span>
      </div>

      {page === "list" ? (
        <div className={s.main}>
          <div className={s.title}>
            <div>
              <small>Hiring</small>
              <b>Applicants</b>
            </div>
            <span className={s.search} aria-hidden>
              <Search /> Search name or city
            </span>
            <span className={s.black} aria-hidden>
              Invite applicants
            </span>
          </div>

          <div className={s.tabs} role="group" aria-label="Job">
            {[null, ...jobs.keys()].map((j) => (
              <button key={j ?? "all"} type="button" aria-pressed={job === j} onClick={() => back(j)}>
                {j !== null && <i style={{ background: jobDots[j] }} aria-hidden />}
                {j === null ? "All jobs" : jobs[j]}
                <small>{applicants.filter((a) => j === null || a.job === j).length}</small>
              </button>
            ))}
          </div>

          <div className={s.tiles}>
            {tiles.map(({ id, label, tone }) => (
              <button
                key={id}
                type="button"
                className={tone}
                aria-pressed={tile === id}
                onClick={() => {
                  touch();
                  setTile(tile === id ? null : id);
                }}
              >
                <span>{label}</span>
                <b>{inJob.filter(({ i }) => status[i] === id).length}</b>
              </button>
            ))}
          </div>

          <div className={s.split}>
            <section className={s.card}>
              <div className={s.tableTop}>
                <b>{job === null ? "All applicants" : jobs[job]}</b>
                <ul aria-label="What the marks mean">
                  {matchOrder.map((m) => (
                    <li key={m}>
                      <Dot match={m} />
                      {matchInfo[m].label}
                    </li>
                  ))}
                </ul>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Applicant</th>
                    <th className={s.wide}>Job</th>
                    <th className={s.wide}>Status</th>
                    <th>Essentials</th>
                    <th className={s.wide}>Tasks</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(({ a, i }) => (
                    <tr key={a.name} className={cn(who === i && s.picked)} onClick={() => look(i)}>
                      <td>
                        <span className={s.who}>
                          <Person who={a} />
                          <span>
                            <button type="button" aria-pressed={who === i}>
                              {a.name}
                            </button>
                            <small>{a.city}</small>
                          </span>
                        </span>
                      </td>
                      <td className={s.wide}>
                        <span className={s.role}>
                          <i style={{ background: jobDots[a.job] }} aria-hidden />
                          {jobs[a.job]}
                        </span>
                      </td>
                      <td className={s.wide}>
                        <StatusBadge status={status[i]} />
                      </td>
                      <td>
                        {a.proof.length ? (
                          <span className={s.dots}>
                            {a.proof.map((p, j) => (
                              <Dot key={mustHaves[j]} match={p.match} skill={mustHaves[j]} />
                            ))}
                          </span>
                        ) : (
                          <small>Not scored yet</small>
                        )}
                      </td>
                      <td className={s.wide}>{shared(a).length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && <p className={s.nobody}>No applicants match this filter.</p>}
            </section>

            <section aria-label={`Quick look at ${person.name}`} className={cn(s.card, s.quick)}>
              <small>Quick look</small>
              <div className={s.who}>
                <Person who={person} big />
                <span>
                  <b>{person.name}</b>
                  <small>
                    {jobs[person.job]} · {person.city}
                  </small>
                </span>
              </div>
              {scored ? (
                <>
                  <p className={s.counts}>
                    {counts.map(
                      ({ m, n }) =>
                        n > 0 && (
                          <span key={m} className={cn(s.chip, matchInfo[m].tone)}>
                            {n} {matchInfo[m].label.toLowerCase()}
                          </span>
                        ),
                    )}
                  </p>
                  <ul>
                    {person.proof.map((p, i) => (
                      <li key={mustHaves[i]}>
                        <Dot match={p.match} />
                        <span>
                          <b>{mustHaves[i]}</b>
                          <small>{reason(p)}</small>
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>Matches against the essentials show here once the assessment is scored.</p>
              )}
              <div className={s.actions}>
                <button type="button" className={s.black} aria-pressed={listed} disabled={!scored} onClick={() => mark("shortlisted")}>
                  {listed ? "Shortlisted" : "Shortlist"}
                </button>
                <button type="button" className={cn(s.plain, pressing && s.pressed)} onClick={() => open(0)}>
                  Open full evidence
                </button>
              </div>
            </section>
          </div>
        </div>
      ) : (
        <div className={s.main}>
          <div className={s.profile}>
            <p className={s.crumbs}>
              <button type="button" onClick={() => back(null)}>
                Applicants
              </button>{" "}
              /{" "}
              <button type="button" onClick={() => back(person.job)}>
                {jobs[person.job]}
              </button>{" "}
              / <span>{person.name}</span>
            </p>
            <Person who={person} big />
            <div>
              <b>{person.name}</b>
              <p>
                <StatusBadge status={now} />
                {person.city} · {jobs[person.job]}
              </p>
            </div>
            <div className={s.actions}>
              <button type="button" className={cn(s.plain, s.wide)} aria-pressed={now === "rejected"} disabled={!scored} onClick={() => mark("rejected")}>
                Not selected
              </button>
              <button type="button" className={s.plain} aria-pressed={now === "interview"} disabled={!scored} onClick={() => mark("interview")}>
                <CalendarPlus aria-hidden /> {now === "interview" ? "Interview requested" : "Request interview"}
              </button>
              <button type="button" className={s.black} aria-pressed={listed} disabled={!scored} onClick={() => mark("shortlisted")}>
                <Check aria-hidden /> {listed ? "Shortlisted" : "Shortlist"}
              </button>
            </div>
          </div>
          <p className={s.lock}>
            <Lock aria-hidden /> You see only the answers {first} chose to share.
          </p>

          {scored ? (
            <div className={s.detail}>
              <div className={s.left}>
                <section className={s.score}>
                  <span>Essentials matched</span>
                  <p>
                    <b>{hits}</b> of {mustHaves.length}
                  </p>
                  <div aria-hidden>
                    {counts.map(({ m, n }) => n > 0 && <i key={m} style={{ flexGrow: n, background: matchInfo[m].bar }} />)}
                  </div>
                  <ul>
                    {counts.map(({ m, n }) => (
                      <li key={m}>
                        <i style={{ background: matchInfo[m].bar }} aria-hidden />
                        {matchInfo[m].label} <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </section>
                <section className={cn(s.card, s.essentials)}>
                  <b>Essential competencies</b>
                  <ul>
                    {person.proof.map((p, i) => (
                      <li key={mustHaves[i]}>
                        <button type="button" aria-pressed={skill === i} onClick={() => open(i)}>
                          <Dot match={p.match} />
                          <span>
                            <b>{mustHaves[i]}</b>
                            <MatchChip match={p.match} />
                            <small>{reason(p)}</small>
                            {isProof(p) && <em>See evidence · {p.task.split(" · ")[1]} →</em>}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className={s.right}>
                <p className={s.heading}>
                  <b>Evidence and highlights</b>
                  <small>
                    {taskCount(person)} · shared by {first}
                  </small>
                </p>
                <div key={`${who}-${skill}`} className={s.swap}>
                  {isProof(proof) && voice && shape ? (
                    <EvidenceCard
                      proof={proof}
                      skill={mustHaves[skill]}
                      voice={voice}
                      shape={shape}
                      name={first}
                      t={t}
                      running={running}
                      onPlay={() => {
                        touch();
                        if (over) seek(0);
                        setPlaying(!running);
                      }}
                    />
                  ) : (
                    <div className={cn(s.card, s.hidden)}>
                      <b>
                        <EyeOff aria-hidden /> Not shared
                      </b>
                      <p>
                        {first} hasn’t shared the {proof?.task}, so there is no level for “{mustHaves[skill].toLowerCase()}”. Applicants choose what you see.
                      </p>
                    </div>
                  )}
                </div>
                {shared(person)
                  .filter((x) => x.task !== (isProof(proof) ? proof.task : ""))
                  .map(({ task, skill: i }) => {
                    const p = person.proof[i] as Proof;
                    const { icon: Kind, tone } = forms[p.form];
                    return (
                      <button key={task} type="button" className={cn(s.card, s.shut)} onClick={() => open(i)}>
                        <span className={cn(s.kind, tone)}>
                          <Kind aria-hidden />
                        </span>
                        <b>{task}</b>
                        <MatchChip match={p.match} />
                        <ChevronRight aria-hidden />
                      </button>
                    );
                  })}
                {hidden.length > 0 && isProof(proof) && (
                  <p className={s.dashed}>
                    <EyeOff aria-hidden /> Not shared: {hidden.join(", ")}
                  </p>
                )}
              </section>
            </div>
          ) : (
            <div className={cn(s.card, s.waiting)}>
              <Hourglass aria-hidden />
              <b>Not scored yet</b>
              <p>{first} hasn’t finished the assessment yet. You’ll see matches once it’s submitted and scored.</p>
            </div>
          )}
        </div>
      )}

      <div className={s.note}>
        <p>Sample data, no sound. Try it: pick an applicant, then open the full evidence.</p>
        {demo && !still && (
          <button type="button" onClick={() => setPlaying((v) => !v)}>
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>
    </div>
  );
}
