import { cn } from "@/lib/cn";

const PROOF = "See if they can sell";
const ways = [
  { name: "The usual way", steps: ["Read resumes", "Make first calls", "Interview", "Hire", PROOF] },
  { name: "With GrowthYari", steps: [PROOF, "Interview", "Hire"] },
];

/** The same hire twice. Finding out who can sell moves from the last step to the first. Two rows, or two columns on phones. */
export function WaysToHire() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-7">
      {ways.map((w) => (
        <div key={w.name} className="grid content-start items-center gap-2.5 lg:grid-cols-[170px_minmax(0,1fr)] lg:gap-4">
          <h3 className="text-[18px] sm:text-[20px]">{w.name}</h3>
          <ol className="grid gap-1.5 sm:grid-cols-5">
            {w.steps.map((step) => (
              <li
                key={step}
                className={cn(
                  "flex min-h-12 items-center rounded-[11px] px-3 py-2 text-[15px] leading-tight font-medium sm:min-h-19 sm:rounded-[14px] sm:px-4.5 sm:text-[17px]",
                  step === PROOF ? "bg-rose" : "bg-wash",
                )}
              >
                {step}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}
