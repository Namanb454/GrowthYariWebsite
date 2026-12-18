import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { Button, Container, Label, Reveal } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

export type Cta = { label: string; href: string };
export type Card = { title: string; body: string; href?: string; linkLabel?: string };

const h2 = "text-3xl leading-[1.08] tracking-tight sm:text-4xl";

/** Wraps a marketing page in the site chrome. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

/** The dark opening band at the top of a marketing page. */
export function PageIntro({
  label,
  title,
  lead,
  primary,
  secondary,
}: {
  label: string;
  title: ReactNode;
  lead: string[];
  primary?: Cta;
  secondary?: Cta;
}) {
  return (
    <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <Container className="relative">
        <Label dark>{label}</Label>
        <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.4rem]">{title}</h1>
        <div className="mt-6 max-w-2xl space-y-4">
          {lead.map((p) => (
            <p key={p} className="text-[17px] leading-relaxed text-white/65 sm:text-lg">
              {p}
            </p>
          ))}
        </div>
        {primary && (
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={primary.href} variant="light" size="lg">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="link-dark" arrow>
                {secondary.label}
              </Button>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}

/** Light section: heading on the left, body on the right. */
export function Split({ id, title, children }: { id?: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <h2 className={h2}>{title}</h2>
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">{children}</div>
      </Container>
    </section>
  );
}

/** Light full-width section: heading, optional lead, optional content underneath. */
export function Stacked({ id, title, lead, children }: { id?: string; title: ReactNode; lead?: string; children?: ReactNode }) {
  return (
    <section id={id} className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container>
        <h2 className={cn(h2, "max-w-3xl")}>{title}</h2>
        {lead && <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-muted">{lead}</p>}
        {children && <div className="mt-14">{children}</div>}
      </Container>
    </section>
  );
}

/** A grid of cards with hairline dividers, numbered 01, 02, ... */
export function Cards({ items, cols = "sm:grid-cols-2 lg:grid-cols-3" }: { items: Card[]; cols?: string }) {
  return (
    <div className={cn("grid gap-px overflow-hidden rounded-[20px] border border-line bg-line", cols)}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 3) * 0.05} className="flex flex-col bg-white p-7">
          <p className="font-mono text-[12px] text-ink/35">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-8 text-lg tracking-tight">{it.title}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{it.body}</p>
          {it.href && (
            <Link href={it.href} className="mt-auto pt-6 text-sm font-medium text-ink underline underline-offset-4 hover:text-green">
              {it.linkLabel}
            </Link>
          )}
        </Reveal>
      ))}
    </div>
  );
}

/** Ordered rows with a number and optional title. */
export function Numbered({ items }: { items: { title?: string; body: string }[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {items.map((it, i) => (
        <li key={it.body} className="flex gap-5 py-6">
          <span className="font-mono text-[12px] text-ink/35">{String(i + 1).padStart(2, "0")}</span>
          <div>
            {it.title && <p className="font-medium text-ink">{it.title}</p>}
            <p className="text-[16px] leading-relaxed text-ink/80">{it.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Plain rows with a green dot. */
export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 py-5 text-[16px] text-ink/80">
          <span className="size-1.5 shrink-0 rounded-full bg-green" />
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Question and answer pairs. */
export function QA({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((it) => (
        <div key={it.q} className="grid gap-3 py-7 md:grid-cols-[1fr_1.4fr] md:gap-10">
          <dt className="text-lg tracking-tight">{it.q}</dt>
          <dd className="text-[15.5px] leading-relaxed text-muted">{it.a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Dark rounded closing band with a headline and two calls to action. */
export function ClosingBand({ title, lead, primary, secondary }: { title: ReactNode; lead: string; primary: Cta; secondary?: Cta }) {
  return (
    <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 py-20 text-center text-white sm:rounded-[48px] sm:py-28">
        <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-[2.4rem] leading-[1.02] tracking-[-0.045em] sm:text-6xl">{title}</h2>
          <p className="mt-6 text-[17px] text-white/60">{lead}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Button href={primary.href} variant="light" size="lg">
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} variant="link-dark" arrow>
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
