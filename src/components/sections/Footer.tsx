import Link from "next/link";
import { navGroups } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";

const columns = [
  ...navGroups.map((g) => ({ title: g.label, links: g.links })),
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="serif mt-6 text-2xl text-ink">Building the future of evidence-based hiring.</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              An evidence-based hiring platform built to help employers discover demonstrated talent and make informed hiring decisions.
            </p>
            <p className="label mt-8 text-muted">Consent before every recording · Data used only for hiring</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="label text-ink/40">{c.title}</p>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[14px] text-ink/70 transition-colors hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} GrowthYari. Made in India.</p>
          <p className="font-mono text-[12px]">English · हिंदी · Hinglish</p>
        </div>
      </Container>
      <p
        aria-hidden
        className="pointer-events-none mt-6 -mb-[0.22em] text-center text-[21vw] leading-none font-semibold tracking-[-0.07em] text-transparent select-none [-webkit-text-stroke:1px_rgb(13_15_14/0.12)]"
      >
        GrowthYari
      </p>
    </footer>
  );
}
