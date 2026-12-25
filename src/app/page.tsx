import Link from "next/link";
import type { ReactNode } from "react";
import { Closing } from "@/components/home/Closing";
import { EvidenceViewer } from "@/components/home/EvidenceViewer";
import { Hero } from "@/components/home/Hero";
import { HireStory } from "@/components/home/HireStory";
import { WaysToHire } from "@/components/home/WaysToHire";
import { SiteShell } from "@/components/site/SiteShell";
import { Faq } from "@/components/ui/Faq";
import { freeOffer, plans, rupees } from "@/lib/pricing";

const questions = [
  { q: "Do you send me applicants?", a: "You bring your own, from any job board, referral or agency. GrowthYari shows you what they can do." },
  { q: "Who decides the level of each skill?", a: "Two separate AI scorings look at the same answer. If they disagree, a person on our team reviews it. You always see the words behind the level." },
  { q: "Do applicants know AI is involved?", a: "Yes. They are told before they start, and agree that calls are recorded and scored by AI. They never pay." },
  { q: "Can I choose which skills it looks for?", a: "Yes. You set the must-haves, the nice-to-haves and what you can train. Nothing goes out until you approve it." },
];

const cheapest = Math.min(...plans.flatMap((p) => (typeof p.price === "number" ? [p.price] : [])));
const more = [
  { title: "Who it’s for", href: "/solutions", text: "D2C brands, inside sales, customer support, BPOs and business development" },
  { title: "Product", href: "/product", text: "The tasks, the evidence and the Hiring Thesis in detail" },
  { title: "Pricing", href: "/pricing", text: `Pay as you go, or from ${rupees(cheapest)} a month. 18% GST is added` },
  { title: "About", href: "/about", text: "Who we are and why we built this" },
];

/** Every section below the hero: a heading, one short paragraph beside it, then one thing to look at. */
function Part({ id, title, text, children }: { id: string; title: string; text: string; children: ReactNode }) {
  return (
    <section id={id} className="wrap pt-[clamp(84px,9.5vw,140px)]">
      <div className="mb-[clamp(30px,3.6vw,52px)] grid gap-x-[clamp(28px,6vw,100px)] gap-y-4.5 lg:grid-cols-2">
        <h2 className="max-w-[10.5em]">{title}</h2>
        <p className="max-w-[50ch] text-[17px] leading-normal text-mute sm:text-[19px] lg:pt-[0.45em]">{text}</p>
      </div>
      {children}
    </section>
  );
}

/** A line under a picture, with a link to the page that says more. */
function Below({ href, link, children }: { href: string; link: string; children: ReactNode }) {
  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-1 text-[15.5px] text-mute">
      <p>{children}</p>
      <Link href={href} className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-1 underline-offset-4">
        {link}
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell start="night">
      <Hero />
      <div className="[&_h2]:text-[clamp(34px,4vw,56px)] [&_h2]:leading-[1.04]">
        <Part
          id="why"
          title="Hiring finds out last who can sell."
          text="You need 50 salespeople and 400 apply. Their resumes read the same, so you spend 100 hours on first calls and hire the ones who sound good. Then a customer says it costs too much, and your new hire goes quiet."
        >
          <WaysToHire />
        </Part>
        <Part
          id="evidence"
          title="Every applicant leaves you evidence."
          text="Eight short sales tasks, about an hour in all. They speak, write, get pushed back and try again. You open what they did, with a level and a reason for each skill."
        >
          <EvidenceViewer />
          <Below href="/product/evidence" link="More about evidence">
            Sample applicant. Applicants choose which answers each company sees, and can stop sharing at any time.
          </Below>
        </Part>
        <Part id="how" title="From one link to the right interview." text="Follow one hire. You set up the job on Tuesday afternoon. By Wednesday morning you know who to meet.">
          <HireStory />
          <Below href="/how-it-works" link="See each step">
            Sample company and people. The software never rejects anyone. You decide who to interview and who to hire.
          </Below>
        </Part>
        <Part id="start" title={freeOffer.title} text={freeOffer.how}>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-3">
            {more.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="block h-full border-t-2 border-rule pt-4.5 pr-3 pb-2 transition-colors hover:border-rose">
                  <span className="block font-display text-[21px] leading-[1.2] font-medium tracking-[-0.03em] sm:text-[24px]">{m.title}</span>
                  <span className="mt-2 block max-w-[28ch] text-[16px] leading-[1.45] text-mute">{m.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Part>
        <section id="questions" className="wrap py-[clamp(84px,9.5vw,140px)]">
          <Faq title="Questions" items={questions} />
        </section>
        <Closing />
      </div>
    </SiteShell>
  );
}
