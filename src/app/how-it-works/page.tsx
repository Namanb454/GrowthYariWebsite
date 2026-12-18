import type { Metadata } from "next";
import { Shell, PageIntro, Bullets, ClosingBand } from "@/components/marketing/Page";
import { Container } from "@/components/ui/primitives";
import { demoHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "How Evidence-Based Hiring Works — GrowthYari",
  description: "Discover how GrowthYari helps employers define requirements, assess applicants and make informed hiring decisions.",
};

const steps = [
  {
    n: "01",
    title: "Define your hiring requirements.",
    sub: "Start with a Hiring Thesis.",
    lines: [
      "Identify the competencies your business needs.",
      "Separate essential abilities from preferred and trainable competencies, so your assessment focuses on what actually matters.",
      "Use AI assistance to structure your requirements and customise the final Hiring Thesis.",
    ],
  },
  {
    n: "02",
    title: "Create your assessment.",
    sub: "Turn requirements into practical challenges.",
    lines: [
      "Generate an assessment based on your Hiring Thesis.",
      "Choose relevant assessment activities, customise workplace scenarios and review the final assessment before sharing it.",
      "Create an experience that reflects the actual responsibilities of the role.",
    ],
  },
  {
    n: "03",
    title: "Invite your applicants.",
    sub: "Give applicants an opportunity to demonstrate their abilities.",
    lines: [
      "Share assessment invitations with your existing applicants.",
      "Applicants complete the assessment activities created for your role.",
      "Assessment usage is covered through your organisation's credit balance.",
    ],
  },
  {
    n: "04",
    title: "Review the evidence.",
    sub: "Understand performance beyond the resume.",
    lines: [
      "Explore structured competency evaluations, supporting quotes, recordings, transcripts and assessment reasoning.",
      "Review demonstrated abilities against your hiring requirements.",
      "Identify areas of strength and competencies that may need further evaluation.",
    ],
  },
  {
    n: "05",
    title: "Make your decision.",
    sub: "Shortlist with greater clarity.",
    lines: [
      "Use the available evidence to decide which applicants should move forward.",
      "Conduct additional interviews where needed and make your final hiring decision with a clearer understanding of applicant abilities.",
    ],
  },
];

export default function HowItWorksPage() {
  return (
    <Shell>
      <PageIntro
        label="A simpler path to evidence-based hiring"
        title={
          <>
            From your next open role to your next <span className="serif text-mint">informed hiring decision.</span>
          </>
        }
        lead={["Define your requirements, create meaningful assessments and review demonstrated abilities through one connected hiring workflow."]}
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />

      {steps.map((s) => (
        <section key={s.n} className="relative border-t border-line py-16 sm:py-24">
          <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="font-mono text-[12px] text-ink/35">Step {s.n}</p>
              <h2 className="mt-4 text-3xl leading-[1.08] tracking-tight sm:text-4xl">{s.title}</h2>
            </div>
            <div className="space-y-4 text-[17px] leading-relaxed text-muted">
              <p className="font-medium text-ink">{s.sub}</p>
              {s.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <section className="relative border-t border-line py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="serif text-3xl leading-snug text-ink">GrowthYari supports your judgement. It never replaces it.</p>
          </div>
          <div>
            <p className="mb-6 text-[17px] font-medium text-ink">One connected workflow. Your hiring process.</p>
            <Bullets
              items={["Your business requirements", "Your custom assessments", "Your invited applicants", "Your evidence-backed evaluations", "Your final hiring decision"]}
            />
          </div>
        </Container>
      </section>

      <ClosingBand
        title={
          <>
            Your next hire <span className="serif text-mint">starts here.</span>
          </>
        }
        lead="Create your first Hiring Thesis and experience a more meaningful approach to hiring."
        primary={{ label: "Start Hiring", href: demoHref }}
        secondary={{ label: "Book a Demo", href: demoHref }}
      />
    </Shell>
  );
}
