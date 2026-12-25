import { cn } from "@/lib/cn";
import type { Piece } from "@/lib/evidence";
import { loudness, speak } from "@/lib/voice";
import { Icon, type IconName } from "@/components/app/Icon";
import s from "./piece.module.css";

const icons: Record<Piece["form"], IconName> = { video: "video", call: "phone", voice: "mic", email: "mail", message: "chat" };
const BARS = 34;

/** The recording as a row of bars. Its shape comes from the words, so no two are alike. */
function Recording({ text }: { text: string }) {
  const voice = speak([{ who: 1, text }]);
  return (
    <span className={s.recording}>
      {Array.from({ length: BARS }, (_, i) => (
        <i key={i} style={{ height: `${Math.round(12 + loudness(voice, ((i + 0.5) / BARS) * voice.length) * 88)}%` }} />
      ))}
    </span>
  );
}

/** One piece of evidence. Everything is sized in em, so the font size sets how big it is. `--on` (0 to 1) marks the words and shows the level. */
export function PieceCard({ piece: p, className }: { piece: Piece; className?: string }) {
  return (
    <div className={cn(s.piece, s[p.kind], className)}>
      <div className={s.top}>
        <Icon name={icons[p.form]} className={s.icon} />
        <span>{p.label}</span>
        {p.length && <time>{p.length}</time>}
      </div>
      {p.form === "video" ? (
        <span className={s.video}>
          <Icon name="play" className={s.icon} />
          <i />
        </span>
      ) : p.length ? (
        <Recording text={p.quote} />
      ) : (
        <span className={s.writing}>
          <i />
          <i />
        </span>
      )}
      <p className={s.quote}>
        <mark>{p.quote}</mark>
      </p>
      <div className={s.foot}>
        <span>{p.shows}</span>
        <b>{p.level}</b>
      </div>
    </div>
  );
}
