import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import { gst, plans, rupees, type Plan } from "@/lib/pricing";

function Points({ items, className, tick }: { items: string[]; className?: string; tick?: string }) {
  return (
    <ul className={cn("grid content-start gap-2.5 text-[16px] leading-snug", className)}>
      {items.map((p) => (
        <li key={p} className="flex gap-2.5">
          <Check className={cn("mt-0.5 size-4 shrink-0", tick)} strokeWidth={2.5} aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = plan.popular;
  return (
    <li className={cn("flex flex-col rounded-[28px] p-[clamp(22px,2vw,30px)]", dark ? "bg-night text-white" : "bg-wash")}>
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h2 className="text-[22px] leading-tight tracking-[-0.025em]">{plan.name}</h2>
        {plan.popular && <p className="rounded-full bg-rose px-3 py-1 text-[14px] leading-normal font-medium text-ink">Most popular</p>}
      </div>
      <p className="mt-7">
        <span className="block font-display text-[clamp(44px,3.7vw,54px)] leading-none font-medium tracking-[-0.05em] tabular-nums">{rupees(plan.price ?? 0)}</span>
        <span className={cn("mt-2.5 block text-[16px]", dark ? "text-haze" : "text-mute")}>
          {plan.unit} <span className="whitespace-nowrap">{gst}</span>
        </span>
      </p>
      <p className="mt-5 text-[17px] leading-snug sm:min-h-[2lh]">{plan.summary}</p>
      <Points
        items={plan.points}
        className={cn("mt-5 mb-8 border-t pt-5", dark ? "border-night-line text-haze" : "border-ink/12 text-mute")}
        tick={dark ? "text-rose" : "text-ink"}
      />
      <ButtonLink href={plan.cta.href} look={dark ? "light" : "dark"} className="mt-auto w-full">
        {plan.cta.label}
        <span className="sr-only"> with {plan.name}</span>
      </ButtonLink>
    </li>
  );
}

/** The plan with no fixed price: a wide card under the others. */
function AgreedCard({ plan }: { plan: Plan }) {
  return (
    <li className="grid items-center gap-x-12 gap-y-7 rounded-[28px] bg-blush p-[clamp(22px,3vw,44px)] sm:col-span-2 lg:grid-cols-[1.5fr_1fr_auto] xl:col-span-4">
      <div>
        <h2 className="text-[22px] leading-tight tracking-[-0.025em]">{plan.name}</h2>
        <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="font-display text-[clamp(28px,2.6vw,38px)] leading-[1.05] font-medium tracking-[-0.035em]">{plan.unit}</span>
          <span className="text-[14px] whitespace-nowrap text-[#6c4551]">{gst}</span>
        </p>
        <p className="mt-3 max-w-[52ch] text-[17px] text-[#6c4551]">{plan.summary}</p>
      </div>
      <Points items={plan.points} />
      <ButtonLink href={plan.cta.href} className="w-full lg:w-auto">
        {plan.cta.label}
      </ButtonLink>
    </li>
  );
}

export function PlanCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {plans.map((p) => (p.price === undefined ? <AgreedCard key={p.name} plan={p} /> : <PlanCard key={p.name} plan={p} />))}
    </ul>
  );
}
