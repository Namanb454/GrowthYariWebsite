import type { Metadata } from "next";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Button, Container, Label, Reveal } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI-Assisted Custom Hiring Assessments — GrowthYari",
  description: "Create role-specific assessments using voice role-plays, written tasks and practical workplace scenarios to evaluate demonstrated abilities.",
};

const types = [
  { title: "AI-powered voice role-plays", body: "Simulate realistic customer conversations and evaluate how applicants respond to objections, questions and challenging situations." },
  { title: "Recorded pitches", body: "Understand how applicants explain products, communicate value and present their ideas." },
  { title: "Written communication tasks", body: "Evaluate clarity, professional communication and the ability to respond to workplace situations." },
  { title: "Spreadsheet-based activities", body: "Understand how applicants interpret information and approach practical business tasks." },
  { title: "Revision activities", body: "Discover how applicants reflect on feedback and improve their initial responses." },
  { title: "Messaging scenarios", body: "Evaluate how applicants handle customer communication through realistic messaging situations." },
];

const approve = [
  "Let AI help generate assessment drafts from your hiring requirements.",
  "Review the suggested activities, make changes and approve the assessment before inviting applicants.",
  "You stay in control of what applicants are evaluated on.",
];

export default function AssessmentsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Intro */}
        <section className="relative overflow-hidden bg-night pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
          <Container className="relative">
            <Label dark>Assess what actually matters</Label>
            <h1 className="mt-5 max-w-4xl text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.4rem]">
              Don&apos;t just interview talent. <span className="serif text-mint">See it in action.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-white/65 sm:text-lg">
              Create role-specific assessments that help applicants demonstrate their abilities through realistic workplace tasks.
            </p>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/65">
              Go beyond generic interview questions and discover how applicants think, communicate and perform.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={demoHref} variant="light" size="lg">
                Create an Assessment
              </Button>
              <Button href={demoHref} variant="link-dark" arrow>
                Book a Demo
              </Button>
            </div>
          </Container>
        </section>

        {/* Abilities vs description */}
        <section className="relative py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Real abilities deserve <span className="serif text-green">real challenges.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>Someone can describe themselves as a great communicator, problem-solver or salesperson.</p>
              <p>But describing an ability is different from demonstrating it.</p>
              <p className="text-ink">GrowthYari helps employers create assessment experiences that reveal performance through action.</p>
            </div>
          </Container>
        </section>

        {/* Types */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container>
            <h2 className="max-w-3xl text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Different abilities need <span className="serif text-green">different assessments.</span>
            </h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {types.map((t, i) => (
                <Reveal key={t.title} delay={(i % 3) * 0.05} className="bg-white p-7">
                  <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
                  <h3 className="mt-8 text-lg tracking-tight">{t.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.body}</p>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* Built around your business */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
              Assessments built <span className="serif text-green">around your business.</span>
            </h2>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <p>Create assessments based on the competencies identified in your Hiring Thesis.</p>
              <p>Customise scenarios, activities and evaluation requirements according to your role.</p>
              <p className="text-ink">
                Whether you want to assess customer communication, objection handling or practical reasoning, your assessment reflects what matters to
                your business.
              </p>
            </div>
          </Container>
        </section>

        {/* AI + approval */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">
                AI-assisted creation. <span className="serif text-green">Employer-approved assessments.</span>
              </h2>
            </div>
            <ol className="divide-y divide-line border-y border-line">
              {approve.map((s, i) => (
                <li key={s} className="flex gap-5 py-6">
                  <span className="font-mono text-[12px] text-ink/35">0{i + 1}</span>
                  <p className="text-[16px] leading-relaxed text-ink/80">{s}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* Bring your own applicants + evidence */}
        <section className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="text-3xl leading-[1.08] tracking-tight sm:text-4xl">Bring your own applicants.</h2>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">
                Share assessment invitations with applicants already in your hiring pipeline. They complete their employer-invited assessment, so your
                team can review demonstrated abilities before moving forward.
              </p>
            </div>
            <div className="space-y-5 text-[17px] leading-relaxed text-muted">
              <h3 className="serif text-2xl text-ink">Turn every completed assessment into meaningful evidence.</h3>
              <p>Review applicant responses, competency evaluations and supporting evidence to understand how applicants performed against your requirements.</p>
              <p className="text-ink">Every task has a purpose. Every response contributes to a better-informed decision.</p>
            </div>
          </Container>
        </section>

        {/* Closing */}
        <section className="relative px-3 pb-3 sm:px-5 sm:pb-5">
          <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-night px-6 py-20 text-center text-white sm:rounded-[48px] sm:py-28">
            <div className="pointer-events-none absolute inset-0 grid-lines-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-[2.4rem] leading-[1.02] tracking-[-0.045em] sm:text-6xl">
                Make your next assessment <span className="serif text-mint">about real ability.</span>
              </h2>
              <p className="mt-6 text-[17px] text-white/60">Create an assessment that reflects the work your applicants will actually do.</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <Button href={demoHref} variant="light" size="lg">
                  Create an Assessment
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
