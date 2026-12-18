import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button, Container, Label, Reveal, SectionHead } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Evidence-Based Candidate Assessment Platform — GrowthYari",
  description: "Define hiring requirements, create practical assessments and review candidate evidence through one connected hiring platform.",
};

const thesisPoints = ["AI-assisted hiring requirements", "Customisable competencies", "Role-specific hiring framework", "Employer-controlled requirements"];

const assessments = [
  "AI-assisted assessment creation",
  "Realistic workplace scenarios",
  "Voice-based role-plays",
  "Practical written activities",
  "Customisable assessment tasks",
];

const evidence = ["Competency-level evaluations", "Supporting quotes", "Recordings and transcripts", "Evaluation reasoning", "Role-specific competency alignment"];

const steps = [
  "Define a role.",
  "Create an assessment.",
  "Invite your applicants.",
  "Review the evidence.",
  "Shortlist the right people for your next round.",
];

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Intro */}
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <Container className="relative">
            <Label dark>The GrowthYari platform</Label>
            <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.6rem]">
              Everything you need to <span className="serif text-mint">hire on evidence.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/65 sm:text-lg">
              From defining what makes a successful hire to discovering demonstrated abilities, GrowthYari brings your applicant assessment process
              together in one structured platform.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={demoHref} variant="light" size="lg">
                Start Hiring
              </Button>
              <Button href={demoHref} variant="link-dark" arrow>
                Book a Demo
              </Button>
            </div>
            <div className="mt-20 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-2">
              <h2 className="text-2xl tracking-tight sm:text-3xl">One platform. A more meaningful hiring process.</h2>
              <div className="space-y-5 text-[17px] leading-relaxed text-white/65">
                <p>
                  Hiring is more than finding people with the right qualifications. It is about understanding whether someone has the abilities your
                  business needs.
                </p>
                <p>GrowthYari connects your hiring requirements, assessments and applicant evaluations into a single evidence-first experience.</p>
              </div>
            </div>
          </Container>
        </section>

        {/* Hiring Thesis */}
        <section id="thesis" aria-labelledby="thesis-title" className="relative scroll-mt-16 py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <div id="thesis-title">
                <SectionHead
                  label="Hiring Thesis"
                  title={
                    <>
                      Define what <span className="serif text-green">success looks like.</span>
                    </>
                  }
                  lead="Build a structured understanding of the competencies that matter for your role. Identify essential, preferred and trainable abilities before evaluating a single applicant."
                />
              </div>
              <Button href="/product/hiring-thesis" variant="dark" arrow className="mt-10">
                Explore Hiring Thesis
              </Button>
            </div>
            <Reveal>
              <ul className="divide-y divide-line border-y border-line">
                {thesisPoints.map((p) => (
                  <li key={p} className="py-5 text-[16px] text-ink/80">
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>

        {/* Custom Assessments */}
        <section id="assessments" aria-labelledby="assessments-title" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
          <Container>
            <div id="assessments-title">
              <SectionHead
                label="Custom Assessments"
                title={
                  <>
                    Turn requirements into <span className="serif text-green">real-world assessments.</span>
                  </>
                }
                lead="Create meaningful assessments that reflect the responsibilities and challenges of your open position. Evaluate how applicants perform, not just how they describe their abilities."
              />
            </div>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {assessments.map((a, i) => (
                <Reveal key={a} delay={i * 0.05} className="bg-white p-6">
                  <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
                  <h3 className="mt-8 text-lg tracking-tight">{a}</h3>
                </Reveal>
              ))}
            </div>
            <Button href="/product/assessments" variant="dark" arrow className="mt-10">
              Explore Assessments
            </Button>
          </Container>
        </section>

        {/* Evidence & Evaluations */}
        <section id="evidence" aria-labelledby="evidence-title" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
            <div>
              <div id="evidence-title">
                <SectionHead
                  label="Evidence & Evaluations"
                  title={
                    <>
                      See the evidence <span className="serif text-green">behind every evaluation.</span>
                    </>
                  }
                  lead="Understand applicant performance through structured competency evaluations supported by actual assessment responses."
                />
              </div>
              <Button href="/product/evidence" variant="dark" arrow className="mt-10">
                Explore Evidence &amp; Evaluations
              </Button>
            </div>
            <Reveal>
              <ul className="divide-y divide-line border-y border-line">
                {evidence.map((e) => (
                  <li key={e} className="flex items-center gap-3 py-5 text-[16px] text-ink/80">
                    <span className="size-1.5 rounded-full bg-green" /> {e}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>

        {/* Connected process */}
        <section aria-labelledby="connected-title" className="relative border-t border-line py-16 sm:py-24">
          <Container>
            <div id="connected-title">
              <SectionHead
                label="The process"
                title={
                  <>
                    Keep your entire assessment process <span className="serif text-green">connected.</span>
                  </>
                }
                lead="GrowthYari gives your hiring team a structured way to move from requirements to decisions."
              />
            </div>
            <ol className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line lg:grid-cols-5">
              {steps.map((s, i) => (
                <li key={s} className="bg-white p-6">
                  <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
                  <p className="mt-8 text-[16px] leading-snug">{s}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Human decisions */}
        <section aria-labelledby="human-title" className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-2">
            <h2 id="human-title" className="text-3xl tracking-tight sm:text-4xl">
              Intelligent technology. <span className="serif text-green">Human decisions.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>GrowthYari uses AI to assist with assessment creation and competency evaluations.</p>
              <p>Your team remains responsible for reviewing evidence, shortlisting applicants and making final hiring decisions.</p>
            </div>
          </Container>
        </section>

        {/* Closing */}
        <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 py-20 text-center text-white sm:rounded-[48px] sm:py-28">
            <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-[2.4rem] leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                Build your next hiring process <span className="serif text-mint">on evidence.</span>
              </h2>
              <p className="mt-6 text-[17px] text-white/60">Bring greater clarity to every stage of applicant evaluation.</p>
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
