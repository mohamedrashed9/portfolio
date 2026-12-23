import type { HeroFact } from "../../i18n/ui-copy";

interface HeroFactsProps {
  facts: HeroFact[];
}

/** A row of short, checkable facts under the hero. */
export function HeroFacts({ facts }: HeroFactsProps) {
  return (
    <dl className="mt-16 sm:mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-2 bg-surface px-4 py-6 sm:px-5">
          <dt className="text-body-sm order-2 text-ink-muted">{fact.label}</dt>
          <dd className="text-title order-1 whitespace-nowrap text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
