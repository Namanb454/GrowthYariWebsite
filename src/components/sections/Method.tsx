import { demoHref } from "@/lib/site";
import { Button, Container, Reveal, SectionHead } from "@/components/ui/primitives";

const competencies = [
  { label: "Essential competencies", text: "The abilities an applicant must demonstrate to succeed in the role." },
  { label: "Preferred competencies", text: "Additional abilities that can bring greater value to your business." },
  { label: "Trainable competencies", text: "Skills applicants can develop after joining your organisation." },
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
              lead="A job description tells applicants what the job is. A Hiring Thesis defines what a successful applicant needs to demonstrate. GrowthYari turns your requirements into a structured framework that guides your assessments and evaluations."
            />
          </div>
          <p className="mt-6 text-[16px] leading-relaxed text-muted">
            Create your Hiring Thesis with AI assistance, review the recommendations and customise everything to reflect your actual hiring needs.
          </p>
          <Button href={demoHref} variant="dark" arrow className="mt-10">
            Create Your Hiring Thesis
          </Button>
        </div>
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {competencies.map((c) => (
              <li key={c.label} className="py-5">
                <p className="font-medium">{c.label}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{c.text}</p>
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
  { title: "AI-powered voice role-plays", body: "Evaluate how applicants respond to realistic customer conversations, objections and challenging situations." },
  { title: "Recorded responses", body: "Understand how applicants communicate, present ideas and articulate their thoughts." },
  { title: "Practical written tasks", body: "Evaluate written communication, problem-solving and professional judgement." },
  { title: "Spreadsheet-based tasks", body: "Understand how applicants work with information and approach practical business problems." },
  { title: "Workplace scenarios", body: "Discover how applicants respond to situations they may encounter on the job." },
  { title: "Revision tasks", body: "Evaluate how applicants reflect on feedback and improve their responses." },
];

export function Assessments() {
  return (
    <section id="assessments" className="relative scroll-mt-16 border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHead
          label="Custom assessments"
          title={
            <>
              Stop asking what applicants can do. <span className="serif text-green">Start seeing it.</span>
            </>
          }
          lead="Traditional interview questions often reveal how well someone prepares for an interview. GrowthYari assessments show how well someone can perform in situations relevant to the role. Create assessments that reflect the actual responsibilities, challenges and competencies of your open position."
        />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {assessments.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.05} className="bg-white p-6">
              <p className="font-mono text-[12px] text-ink/35">0{i + 1}</p>
              <h3 className="mt-8 text-lg tracking-tight">{a.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{a.body}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-[15px] text-muted">Every task has a purpose. Every response contributes to a clearer understanding of the applicant.</p>
      </Container>
    </section>
  );
}
