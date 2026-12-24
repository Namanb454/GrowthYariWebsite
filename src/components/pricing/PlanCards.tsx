import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import { creditRate, gst, plans, rupees, type Plan } from "@/lib/pricing";

/** One plan. Its rows sit on the grid's own rows, so prices, lists and buttons line up across cards. */
function PlanCard({ plan, className }: { plan: Plan; className?: string }) {
  const dark = plan.popular;
  const quiet = dark ? "text-haze" : plan.name === "Custom" ? "text-[#6c4551]" : "text-mute";
  return (
    <li
      className={cn(
        "row-span-6 grid grid-rows-subgrid gap-0 rounded-[26px] p-[clamp(20px,1.6vw,24px)]",
        dark ? "bg-night text-white" : plan.name === "Custom" ? "bg-blush" : "bg-wash",
        className,
      )}
    >
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h2 className="text-[21px] leading-tight tracking-[-0.025em]">{plan.name}</h2>
        {plan.popular && <p className="rounded-full bg-rose px-2.5 py-1 text-[13px] leading-normal font-medium text-ink">Most popular</p>}
      </div>
      <p className="mt-6 flex min-h-13 items-end font-display font-medium">
        {typeof plan.price === "number" ? (
          <span className="text-[44px] leading-none tracking-[-0.05em] tabular-nums xl:text-[clamp(38px,3.1vw,44px)]">{rupees(plan.price)}</span>
        ) : (
          <span className="text-[25px] leading-[1.05] tracking-[-0.035em] text-balance">{plan.price}</span>
        )}
      </p>
      <div className={cn("mt-2.5 text-[15px] leading-snug", quiet)}>
        <p>
          {plan.unit} <span className="whitespace-nowrap">{gst}</span>
        </p>
        <p className={cn("mt-3 inline-block rounded-full px-3 py-1 text-[14px] font-medium", dark ? "bg-white/12 text-white" : "bg-white text-ink")}>{creditRate}</p>
      </div>
      <div className="mt-6">
        <p className="text-[18px] leading-snug font-medium">{plan.gives}</p>
        {plan.note && <p className={cn("mt-1.5 text-[14px] leading-snug", quiet)}>{plan.note}</p>}
      </div>
      <ul className={cn("mt-5 mb-7 grid content-start gap-2.5 border-t pt-5 text-[15px] leading-snug", dark ? "border-night-line" : "border-ink/12", quiet)}>
        {plan.points.map((p) => (
          <li key={p} className="flex gap-2">
            <Check className={cn("mt-0.5 size-4 shrink-0", dark ? "text-rose" : "text-ink")} strokeWidth={2.5} aria-hidden />
            {p}
          </li>
        ))}
      </ul>
      <ButtonLink href={plan.cta.href} look={dark ? "light" : "dark"} className="w-full self-end">
        {plan.cta.label}
        <span className="sr-only"> with {plan.name}</span>
      </ButtonLink>
    </li>
  );
}

/** All plans together: one row on wide screens, three over two on laptops, stacked on phones. */
export function PlanCards() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5">
      {plans.map((p, i) => (
        <PlanCard key={p.name} plan={p} className={cn(i < 3 ? "lg:col-span-2" : "lg:col-span-3", i === plans.length - 1 && "sm:col-span-2 lg:col-span-3", "xl:col-span-1")} />
      ))}
    </ul>
  );
}
