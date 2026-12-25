import { demoHref } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** The last thing on the homepage. It runs straight into the footer. */
export function Closing() {
  return (
    <section data-tone="night" className="bg-night text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-7 border-b border-night-line pt-[clamp(70px,8vw,120px)] pb-[clamp(54px,6vw,90px)]">
          <h2 className="max-w-[10em]">Bring one open job. See the evidence.</h2>
          <ButtonLink href={demoHref} look="light">
            Book a demo
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
