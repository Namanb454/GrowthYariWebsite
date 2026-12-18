import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button, Container, Label, Reveal } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Evidence-Backed Candidate Evaluations — GrowthYari",
  description: "Understand candidate performance through competency evaluations, supporting quotes, transcripts and assessment evidence.",
};

const levels = [
  { title: "Limited", body: "Limited evidence of the required competency was demonstrated during the assessment." },
  { title: "Emerging", body: "Foundational ability was demonstrated, with opportunities for improvement." },
  { title: "Competent", body: "The applicant demonstrated effective ability in the assessed competency." },
  { title: "Strong", body: "The applicant demonstrated a high level of ability in the assessed competency." },
];

const support = [
  { title: "Supporting quotes", body: "Review relevant excerpts from applicant responses that support competency evaluations." },
  { title: "Recordings", body: "Explore actual recorded assessment responses." },
  { title: "Transcripts", body: "Understand what applicants said during assessment conversations." },
  { title: "Evaluation reasoning", body: "Review the reasoning behind assigned competency levels." },
  { title: "Task-level performance", body: "Understand how applicants performed across individual assessment activities." },
];

const accountability = [
  { title: "Independent evaluations", body: "Independent AI evaluations help identify inconsistencies in competency assessments." },
  { title: "Transcript-based quote validation", body: "Supporting quotes are checked against assessment transcripts." },
  { title: "Human review mechanisms", body: "Significant evaluation discrepancies are flagged for review." },
  { title: "Audit trail", body: "Evaluation confirmations, changes and overrides are recorded to support accountability." },
];

function Cards({ items, cols }: { items: { title: string; body: string }[]; cols: string }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-[20px] border border-line bg-line ${cols}`}>
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 4) * 0.05} className="bg-white p-7">
          <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
          <h3 className="mt-8 text-lg tracking-tight">{it.title}</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{it.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function EvidencePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Intro */}
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <Container className="relative">
            <Label dark>Beyond scores and assumptions</Label>
            <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.4rem]">
              Every evaluation <span className="serif text-mint">deserves evidence.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/65 sm:text-lg">
              Understand how applicants perform, which competencies they demonstrate and what supports each evaluation.
            </p>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/65">
              GrowthYari brings assessment responses and structured competency insights together to help you make informed hiring decisions.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={demoHref} variant="light" size="lg">
                Start Hiring
              </Button>
              <Button href={demoHref} variant="link-dark" arrow>
                Book a Demo
              </Button>
            </div>
          </Container>
        </section>

        {/* Score vs evidence */}
        <section className="relative py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              A score tells you how much. <span className="serif text-green">Evidence tells you why.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>Traditional assessments often reduce an applicant&apos;s performance to a single number.</p>
              <p>
                But an applicant can be strong in communication, competent in problem-solving and still need development in another essential
                competency.
              </p>
              <p className="text-ink">GrowthYari helps you understand those differences.</p>
            </div>
          </Container>
        </section>

        {/* Levels */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container>
            <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Understand abilities, <span className="serif text-green">one competency at a time.</span>
            </h2>
            <div className="mt-14">
              <Cards items={levels} cols="sm:grid-cols-2 lg:grid-cols-4" />
            </div>
            <p className="mt-10 text-[17px] text-ink/80">A structured evaluation provides more context than an isolated score.</p>
          </Container>
        </section>

        {/* Support */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container>
            <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              See what <span className="serif text-green">supports the evaluation.</span>
            </h2>
            <div className="mt-14">
              <Cards items={support} cols="sm:grid-cols-2 lg:grid-cols-3" />
            </div>
          </Container>
        </section>

        {/* Accountability */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
                Designed for <span className="serif text-green">accountable AI evaluations.</span>
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">
                AI should not be a black box in your hiring process. GrowthYari incorporates review mechanisms to help make its evaluations more transparent
                and accountable.
              </p>
            </div>
            <Cards items={accountability} cols="sm:grid-cols-2" />
          </Container>
        </section>

        {/* Alignment */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Understand alignment with <span className="serif text-green">your hiring requirements.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>Review how demonstrated competencies relate to the requirements defined in your Hiring Thesis.</p>
              <p>Identify direct competency matches, transferable abilities and areas requiring further assessment.</p>
              <p className="text-ink">Focus your next conversation on what you still need to understand.</p>
            </div>
          </Container>
        </section>

        {/* Decision */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              AI brings the evidence together. <span className="serif text-green">You make the decision.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>GrowthYari does not automatically hire or reject your applicants.</p>
              <p>Your hiring team reviews the information, applies its professional judgement and decides who moves forward.</p>
            </div>
          </Container>
        </section>

        {/* Closing */}
        <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 py-20 text-center text-white sm:rounded-[48px] sm:py-28">
            <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-[2.4rem] leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                Better evidence. <span className="serif text-mint">Better-informed decisions.</span>
              </h2>
              <p className="mt-6 text-[17px] text-white/60">Go beyond scores and discover the abilities behind them.</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <Button href={demoHref} variant="light" size="lg">
                  Start Hiring
                </Button>
                <Button href={demoHref} variant="link-dark" arrow>
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
