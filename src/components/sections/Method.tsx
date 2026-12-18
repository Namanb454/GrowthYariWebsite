import { demoHref } from "@/lib/site";
import { Button, Container, Reveal, SectionHead } from "@/components/ui/primitives";

const thesisPoints = [
  "Define essential, preferred and trainable competencies.",
  "Generate hiring requirements with AI assistance.",
  "Create assessments aligned with your business needs.",
  "Review and customise everything before publishing.",
];

export function Thesis() {
  return (
    <section aria-labelledby="thesis-title" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
        <div>
          <div id="thesis-title">
            <SectionHead
              label="Hiring Thesis"
              title={
                <>
                  Great hiring starts with <span className="serif text-green">knowing what great looks like.</span>
                </>
              }
              lead="A job description explains the role. A Hiring Thesis defines what a successful applicant needs to demonstrate. With GrowthYari, turn your hiring requirements into a structured set of competencies that guide your assessments and evaluations."
            />
          </div>
          <Button href={demoHref} variant="dark" arrow className="mt-10">
            Create Your Hiring Thesis
          </Button>
        </div>
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {thesisPoints.map((p) => (
              <li key={p} className="py-5 text-[16px] leading-relaxed text-ink/80">
                {p}
              </li>
            ))}
          </ul>
          <p className="serif mt-8 text-2xl leading-snug">Your business is unique. Your hiring process should be too.</p>
        </Reveal>
      </Container>
    </section>
  );
}

const assessments = [
  { title: "Customer conversations", body: "Understand how applicants handle realistic customer interactions." },
  { title: "Sales role-plays", body: "Evaluate discovery, persuasion, objection handling and communication." },
  { title: "Practical written tasks", body: "Discover how applicants respond to everyday workplace situations." },
  { title: "Business simulations", body: "Evaluate practical thinking through tasks relevant to the role." },
  { title: "Recorded responses", body: "Review how applicants communicate and present their ideas." },
];

export function Assessments() {
  return (
    <section id="assessments" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHead
          label="Assessments"
          title={
            <>
              Real work. Real abilities. <span className="serif text-green">Real evidence.</span>
            </>
          }
          lead="Go beyond conventional interview questions. Give applicants realistic challenges that reveal how they communicate, think, respond and perform."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {assessments.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.05} className="bg-white p-6">
              <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
              <h3 className="mt-8 text-lg tracking-tight">{a.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{a.body}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-[15px] text-muted">Every assessment is designed around the abilities your business needs.</p>
      </Container>
    </section>
  );
}
