import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { footerGroups } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer data-tone="night" className="bg-night text-[16px] text-haze">
      <div className="wrap pt-14 pb-9">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" aria-label="GrowthYari home" className="text-white">
              <Logo cut="var(--color-night)" />
            </Link>
            <p className="mt-4 max-w-[30ch]">Evidence of what every sales and support applicant can do.</p>
          </div>
          {footerGroups.map((g) => (
            <div key={g.label}>
              <p className="font-medium text-white">{g.label}</p>
              <ul className="mt-2">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1.5 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[14px] text-haze-2">
          <p>© {new Date().getFullYear()} GrowthYari. Made in India.</p>
          <p>Applying for a job? Open the link your employer sent you. There are no fees.</p>
        </div>
      </div>
    </footer>
  );
}
