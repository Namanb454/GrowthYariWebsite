import { cn } from "@/lib/cn";
import { customerVoices, customers, type CustomerKey } from "@/lib/customers";
import { mmss } from "@/lib/math";
import { loudness, turnAt } from "@/lib/voice";
import { CallControls } from "@/components/app/parts";
import app from "@/components/app/app.module.css";
import s from "./phone.module.css";

/** The applicant's phone, `t` seconds into a sample call. */
export function Phone({ who, t }: { who: CustomerKey; t: number }) {
  const c = customers[who];
  const voice = customerVoices[who];
  const theirs = voice.turns[turnAt(voice, t)].who === 0;
  return (
    <div className={s.phone}>
      <div className={s.screen}>
        <small className={s.left}>{mmss(Math.max(0, 312 - Math.min(t, 40)))} left</small>
        <span className={cn(app.face, s.face)} style={{ "--loud": theirs ? loudness(voice, t).toFixed(2) : 0 } as React.CSSProperties} aria-hidden>
          {c.initials}
        </span>
        <b className={s.name}>{c.name}</b>
        <span className={s.status}>{theirs ? `${c.name} is speaking` : "Listening: your turn"}</span>
        <div className={s.lines} lang={c.language === "Hindi" ? "hi" : undefined}>
          {voice.turns.map((u, i) => t >= voice.spans[i][0] - 0.1 && (
            <p key={u.text} className={cn(u.who === 1 && s.mine)}>
              {u.text}
            </p>
          ))}
        </div>
        <CallControls />
      </div>
    </div>
  );
}
