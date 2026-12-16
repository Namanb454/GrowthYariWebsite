import Link from "next/link";
import { demoHref, loginHref, nav, privacyHref, site, termsHref, whatsappHref } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";

const columns = [
  { title: "Product", links: [...nav, { label: "Sign in", href: loginHref }] },
  {
    title: "Company",
    links: [
      { label: "Book a demo", href: demoHref },
      { label: "WhatsApp", href: whatsappHref },
      { label: site.contactEmail, href: `mailto:${site.contactEmail}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: privacyHref },
      { label: "Terms of Use", href: termsHref },
      { label: "Privacy questions", href: `mailto:${site.privacyEmail}` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-surface">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              A sales assessment with live AI customer calls. Evidence for every skill you hire for.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] text-muted">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className="text-[14px] text-ink-2 transition-colors hover:text-ink">
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className="text-[14px] break-all text-ink-2 transition-colors hover:text-ink">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} GrowthYari. Made in India.</p>
          <p>Consent before every recording · Used only for hiring</p>
        </div>
      </Container>
    </footer>
  );
}
