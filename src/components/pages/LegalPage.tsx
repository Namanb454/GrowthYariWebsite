import { Fragment } from "react";
import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { legalLinks } from "@/lib/site";

/** A paragraph, a bullet list, a sub-heading (h), or a bold label (l). */
export type Block = string | string[] | { h: string } | { l: string };
export type Section = { id: string; title: string; blocks: Block[] };

/** Splits text so every [bracketed placeholder] is highlighted until it is confirmed. */
function Text({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <mark key={i} className="rounded bg-[#ffc4cd] px-1 text-ink">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (typeof b === "string") {
          return (
            <p key={i} className="mt-4 text-[#43364d]">
              <Text s={b} />
            </p>
          );
        }
        if (Array.isArray(b)) {
          return (
            <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-[#43364d] marker:text-mute">
              {b.map((item) => (
                <li key={item}>
                  <Text s={item} />
                </li>
              ))}
            </ul>
          );
        }
        if ("h" in b) {
          return (
            <h3 key={i} className="mt-9 text-[22px]">
              {b.h}
            </h3>
          );
        }
        return (
          <p key={i} className="mt-6 font-semibold">
            {b.l}
          </p>
        );
      })}
    </>
  );
}

type Props = {
  title: string;
  /** This page's own address, so it can link to the other legal pages. */
  href: string;
  intro?: string;
  effective: string;
  updated: string;
  /** Shows the draft notice. Turn off once every placeholder is confirmed. */
  draft: boolean;
  sections: Section[];
};

/** Terms, Privacy and Refunds share this page: a list of sections, with links to each one at the side. */
export function LegalPage({ title, href, intro, effective, updated, draft, sections }: Props) {
  const others = legalLinks.filter((l) => l.href !== href);
  return (
    <SiteShell>
      <div className="wrap pt-[clamp(120px,20vh,196px)] pb-[clamp(72px,9vw,136px)]">
        <h1>{title}</h1>
        {intro && <p className="mt-7 max-w-[44rem] text-[clamp(19px,1.4vw,22px)]">{intro}</p>}
        <p className="mt-7 text-mute">
          Effective date: <Text s={effective} />. Last updated: <Text s={updated} />.
        </p>
        {draft && <p className="mt-8 max-w-[44rem] rounded-2xl bg-blush p-5">Draft. Replace the highlighted placeholders with confirmed details before this page is published.</p>}

        <div className="mt-[clamp(48px,6vw,88px)] grid gap-x-18 gap-y-12 lg:grid-cols-[0.7fr_1.3fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-120px)] lg:self-start lg:overflow-y-auto">
            <p className="font-medium">On this page</p>
            <ol className="mt-3 text-[16px] text-mute">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block py-1.5 hover:text-ink">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="max-w-[44rem]">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="border-t border-rule pt-8 pb-10">
                <h2 className="text-[clamp(26px,2.3vw,34px)] leading-[1.12] tracking-[-0.03em]">{s.title}</h2>
                <Body blocks={s.blocks} />
              </section>
            ))}
            <p className="border-t border-rule pt-8 text-mute">
              See also{" "}
              {others.map((o, i) => (
                <Fragment key={o.href}>
                  {i > 0 && " and "}
                  <Link href={o.href} className="font-medium text-ink underline decoration-1 underline-offset-4 hover:decoration-2">
                    {o.label}
                  </Link>
                </Fragment>
              ))}
              .
            </p>
          </article>
        </div>
      </div>
    </SiteShell>
  );
}
