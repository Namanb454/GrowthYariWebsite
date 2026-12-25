export type Question = { q: string; a: string };

/** Questions that open in place. Also tells search engines they are questions and answers. */
export function Faq({ title, items }: { title: string; items: Question[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <div className="grid gap-x-18 gap-y-8 lg:grid-cols-[1fr_1.5fr]">
      <h2>{title}</h2>
      <div className="border-b border-rule">
        {items.map((i, n) => (
          <details key={i.q} open={n === 0} className="group border-t border-rule">
            <summary className="flex list-none justify-between gap-6 py-5.5 font-display text-[21px] leading-[1.3] font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
              {i.q}
              <span className="text-[26px] leading-none font-normal text-mute" aria-hidden>
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">–</span>
              </span>
            </summary>
            <p className="max-w-[62ch] pr-10 pb-6 text-mute">{i.a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
    </div>
  );
}
