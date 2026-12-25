import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { demoHref } from "@/lib/site";
import { ButtonLink } from "./ButtonLink";

/** A full-width page section with the site's side margins and top spacing. */
export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("wrap section-gap", className)}>
      {children}
    </section>
  );
}

/** Heading on the left, one short paragraph on the right. */
export function Heading({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="grid items-end gap-x-18 gap-y-5 lg:grid-cols-[1.35fr_1fr]">
      <h2>{title}</h2>
      {children && <p className="max-w-[46ch] text-[19px] text-mute">{children}</p>}
    </div>
  );
}

/** A small print line under a picture. */
export function Note({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("mt-3.5 text-[14px] text-mute", className)}>{children}</p>;
}

/** The big title at the top of an inner page. */
export function PageTitle({ title, lead, children, className }: { title: ReactNode; lead: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h1>{title}</h1>
      <p className="mt-[clamp(20px,3vh,32px)] max-w-[52ch] text-[clamp(18px,1.45vw,21px)] text-mute">{lead}</p>
      {children && <div className="mt-8 flex flex-wrap gap-2.5">{children}</div>}
    </div>
  );
}

/** The last section of an inner page. */
export function EndBand({ title, lead, href = demoHref, label = "Book a demo", second }: { title: ReactNode; lead: string; href?: string; label?: string; second?: { href: string; label: string } }) {
  return (
    <section className="mt-[clamp(96px,12vw,176px)] bg-rose">
      <div className="wrap py-[clamp(72px,9vw,136px)]">
        <h2 className="max-w-[13em] text-[clamp(44px,6.9vw,104px)] leading-[0.95] tracking-[-0.055em]">{title}</h2>
        <div className="mt-8 flex flex-wrap items-center gap-x-12 gap-y-6">
          <p className="max-w-[44ch] flex-1 basis-[300px] text-[clamp(18px,1.5vw,21px)] leading-[1.45]">{lead}</p>
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href={href}>{label}</ButtonLink>
            {second && (
              <ButtonLink href={second.href} className="bg-white/35 text-ink hover:bg-white/60">
                {second.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
