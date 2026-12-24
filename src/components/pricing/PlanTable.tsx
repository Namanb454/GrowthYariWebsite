import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";
import { comparison, gst, plans, rupees, type Cell } from "@/lib/pricing";

function Value({ cell, dark }: { cell: Cell; dark?: boolean }) {
  if (typeof cell === "string") return cell;
  const Mark = cell ? Check : Minus;
  return (
    <>
      <Mark className={cn("size-5", cell ? dark && "text-rose" : dark ? "text-haze-2" : "text-mute")} aria-hidden />
      <span className="sr-only">{cell ? "Included" : "Not included"}</span>
    </>
  );
}

/** Every plan side by side. On small screens it scrolls sideways and the first column stays put. */
export function PlanTable() {
  return (
    <div
      role="region"
      aria-labelledby="compare-plans"
      tabIndex={0}
      className="relative -mx-(--gutter) overflow-x-auto [scrollbar-width:thin] xl:mx-0 xl:overflow-visible"
    >
      <table className="w-full min-w-[980px] sm:min-w-[1120px] xl:min-w-0 table-fixed border-separate border-spacing-0 text-left text-[16px] leading-snug">
        <thead>
          <tr className="align-top">
            <th scope="col" className="sticky left-0 z-10 w-[calc(var(--gutter)+124px)] bg-white sm:w-[calc(var(--gutter)+190px)] xl:static xl:w-[18%]">
              <span className="sr-only">What you get</span>
            </th>
            {plans.map((p) => (
              <th key={p.name} scope="col" className={cn("px-5 pt-6 pb-5 font-normal", p.popular && "rounded-t-[22px] bg-night text-white")}>
                <span className="block font-display text-[21px] leading-tight font-medium tracking-[-0.02em]">{p.name}</span>
                <span className={cn("mt-1.5 block text-[14px]", p.popular ? "text-haze" : "text-mute")}>
                  {typeof p.price === "number" ? `${rupees(p.price)} ${p.unit}` : p.unit ? `${p.price}. ${p.unit}` : p.price} <span className="whitespace-nowrap">{gst}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((r, n) => (
            <tr key={r.label} className="align-top">
              <th scope="row" className="sticky left-0 z-10 border-t border-rule bg-white py-4.5 pr-3 pl-(--gutter) font-medium xl:static xl:pl-0">
                {r.label}
              </th>
              {plans.map((p, i) => (
                <td
                  key={p.name}
                  className={cn("border-t px-5 py-4.5", p.popular ? "border-night-line bg-night text-white" : "border-rule", p.popular && n === comparison.length - 1 && "rounded-b-[22px] pb-7")}
                >
                  <Value cell={Array.isArray(r.cells) ? r.cells[i] : r.cells} dark={p.popular} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
