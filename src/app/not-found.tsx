import { SiteShell } from "@/components/site/SiteShell";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <SiteShell start="night">
      <div data-tone="night" className="bg-night text-white">
        <div className="wrap flex min-h-[82svh] flex-col justify-center pt-28 pb-16">
          <h1 className="max-w-[9em]">Nobody picked up.</h1>
          <p className="mt-7 max-w-[44ch] text-[clamp(18px,1.45vw,21px)] text-haze">This page doesn’t exist, or it has moved. If you followed a job link, check it with the employer who sent it.</p>
          <div className="mt-9 flex flex-wrap gap-2.5">
            <ButtonLink href="/" look="light">
              Go to the homepage
            </ButtonLink>
            <ButtonLink href="/contact" look="ghost">
              Tell us about it
            </ButtonLink>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
