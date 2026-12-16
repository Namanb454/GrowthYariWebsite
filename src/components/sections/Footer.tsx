import Link from "next/link";
import { privacyHref, termsHref } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";

const links = [
  { label: "How it works", href: "/#how" },
  { label: "The assessment", href: "/#day" },
  { label: "For candidates", href: "/#fair" },
  { label: "Privacy", href: privacyHref },
  { label: "Terms", href: termsHref },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-dashed border-line">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.label} href={l.href} className="text-[14px] text-ink-2 transition-colors hover:text-ink">
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} className="text-[14px] text-ink-2 transition-colors hover:text-ink">
                {l.label}
              </a>
            ),
          )}
        </nav>
        <p className="text-[13px] text-muted">© 2026 GrowthYari</p>
      </Container>
    </footer>
  );
}
