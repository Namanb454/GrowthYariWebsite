import { Section } from "@/components/ui/sections";

const rows = [
  { part: "First round", before: "Your team calls everyone, one by one", after: "Everyone builds evidence from one link" },
  { part: "What you learn", before: "What they say they can do", after: "What they showed they can do" },
  { part: "Fairness", before: "Depends on who made the call", after: "Same tasks and same skills for everyone" },
  { part: "What you keep", before: "A few notes", after: "Recordings, transcripts and written answers" },
  { part: "What your team sees", before: "One person’s summary of the call", after: "The same evidence for everyone hiring" },
  { part: "Who decides", before: "You", after: "Still you. The software rejects nobody" },
];
const oldWay = "Resume and phone screen";
const newWay = "With GrowthYari";

/** Before and after. A real table on wide screens; each row becomes its own block on a phone. */
export function Compare() {
  return (
    <Section id="change">
      <h2>What changes for your team.</h2>
      <table className="mt-[clamp(28px,4vw,56px)] block w-full text-left text-[19px] leading-[1.4] md:table">
        <thead className="hidden md:table-header-group">
          <tr className="align-top font-display text-[22px] tracking-[-0.02em]">
            <th scope="col" className="w-[22%]">
              <span className="sr-only">Part of hiring</span>
            </th>
            <th scope="col" className="w-[36%] py-5.5 pr-6 font-medium">
              {oldWay}
            </th>
            <th scope="col" className="rounded-t-[22px] bg-night px-7 pt-7 pb-5.5 font-medium text-white">
              {newWay}
            </th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {rows.map((r) => (
            <tr key={r.part} className="group block border-t border-rule py-5 align-top md:table-row md:border-0 md:py-0">
              <th scope="row" className="block pb-2.5 font-medium md:table-cell md:border-t md:border-rule md:py-5.5 md:pr-6 md:text-[17px] md:font-normal md:text-mute">
                {r.part}
              </th>
              <td className="block pb-3 text-[17px] text-mute md:table-cell md:border-t md:border-rule md:py-5.5 md:pr-6 md:text-[19px]">
                <span className="mb-0.5 block text-[14px] md:hidden">{oldWay}</span>
                {r.before}
              </td>
              <td className="block rounded-[14px] bg-night px-4.5 py-3.5 text-[17px] text-white md:table-cell md:rounded-none md:border-t md:border-night-line md:px-7 md:py-5.5 md:text-[19px] md:group-last:rounded-b-[22px] md:group-last:pb-7.5">
                <span className="mb-0.5 block text-[14px] text-haze md:hidden">{newWay}</span>
                {r.after}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
