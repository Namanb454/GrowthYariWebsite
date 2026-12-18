import Link from "next/link";
import { demoHref, loginHref, nav, site, tryHref, whatsappHref } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Container } from "@/components/ui/primitives";

const columns = [
  { title: "Product", links: [...nav, { label: "For candidates", href: "/#candidates" }, { label: "Hear a session", href: tryHref }] },
  {
    title: "Company",
    links: [
      { label: "Book a demo", href: demoHref },
      { label: "Contact", href: `mailto:${site.contactEmail}` },
      { label: "Sign in", href: loginHref },
    ],
  },
  // Privacy Policy / Terms / Candidate Privacy Notice pages go here once their text is approved.
  { title: "Legal", links: [{ label: "Privacy questions", href: `mailto:${site.privacyEmail}` }] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="serif mt-6 text-2xl text-ink">Hired on evidence.</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              An evidence-based hiring platform built to help employers discover demonstrated talent and make informed hiring decisions.
            </p>
            <p className="label mt-8 text-muted">Consent before every recording · Data used only for hiring</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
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

export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp, ${site.whatsappHours}`}
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full bg-ink py-2 pr-4 pl-2 text-white shadow-[0_16px_40px_-12px_rgb(13_15_14/0.6)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <span className="flex size-8 items-center justify-center rounded-full bg-[#25D366]">
        <svg viewBox="0 0 24 24" className="size-4 fill-white" aria-hidden>
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.3-.5.1-1 .1-1.7-.1a15 15 0 0 1-1.5-.6 12 12 0 0 1-4.6-4.1c-.4-.5-1.1-1.6-1.1-3s.7-2.1 1-2.4c.3-.3.6-.4.8-.4h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.2 1.3Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[13px] font-medium">Chat on WhatsApp</span>
        <span className="hidden text-[11px] text-white/50 sm:block">{site.whatsappHours}</span>
      </span>
    </a>
  );
}
