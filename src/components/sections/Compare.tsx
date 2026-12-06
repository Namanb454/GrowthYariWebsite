import { Check, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { Container, Reveal, SectionHead } from "@/components/ui/primitives";

type Cell = string | boolean;
const cols = ["Phone screen by recruiter", "Written or MCQ test", "Recorded video interview", "GrowthYari"];
const rows: { label: string; cells: Cell[] }[] = [
  { label: "Recruiter time per applicant", cells: ["10–20 minutes", "Low", "Time to watch each video", "None until the shortlist"] },
  { label: "Same questions for everyone", cells: ["Depends on the recruiter", true, true, true] },
  { label: "Tests live conversation", cells: [true, false, "No, one-way", "Yes, with follow-ups"] },
  { label: "Role-play with a customer", cells: ["Rarely", false, false, "Yes, every interview"] },
  { label: "Hindi and Hinglish", cells: ["Depends on the recruiter", "Usually English only", "Yes, but scored by a person", true] },
  { label: "Reason behind the decision", cells: ["Recruiter's notes", "Score only", "Reviewer's notes", "Quotes and recording for every score"] },
  { label: "Available 24 hours", cells: [false, true, true, true] },
];

function Value({ v, hi }: { v: Cell; hi?: boolean }) {
  if (v === true) return <Check className={cn("size-4", hi ? "text-mint" : "text-ink/70")} strokeWidth={2.5} />;
  if (v === false) return <X className="size-4 text-ink/25" strokeWidth={2.5} />;
  return <span className={cn("text-[14px]", hi ? "text-white" : "text-ink/60")}>{v}</span>;
}

export function Compare() {
  return (
    <section className="relative border-t border-line py-28 sm:py-36">
      <Container>
        <SectionHead
          label="Compare"
          index="06"
          title={
            <>
              How GrowthYari compares with the way <span className="serif text-green">you screen today.</span>
            </>
          }
        />

        <Reveal delay={0.1} className="relative mt-14 -mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[860px] border-separate border-spacing-0 text-left">
            <thead>
              <tr>
                <th className="w-[22%]" />
                {cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn(
                      "px-5 pt-5 pb-4 align-bottom text-[13px] font-normal",
                      i === 3 ? "rounded-t-[20px] bg-ink text-[15px] font-medium text-white" : "text-muted",
                    )}
                  >
                    {i === 3 && <span className="mb-2 block size-1.5 rounded-full bg-mint" />}
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r.label}>
                  <th scope="row" className="border-t border-line py-4 pr-4 text-[14px] font-medium text-ink">
                    {r.label}
                  </th>
                  {r.cells.map((c, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        "px-5 py-4 align-middle",
                        ci === 3 ? "border-t border-white/10 bg-ink" : "border-t border-line",
                        ci === 3 && ri === rows.length - 1 && "rounded-b-[20px]",
                      )}
                    >
                      <Value v={c} hi={ci === 3} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  );
}
