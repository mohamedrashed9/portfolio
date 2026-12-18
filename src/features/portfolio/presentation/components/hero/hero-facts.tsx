const facts = [
  { value: "EN + AR", label: "Bilingual, right-to-left interfaces" },
  { value: "200+", label: "Playwright UI tests on one app" },
  { value: "13", label: "Feature slices in one production app" },
  { value: "PWA", label: "Offline-ready, shipped to Android" },
];

/** A row of short, checkable facts under the hero. */
export function HeroFacts() {
  return (
    <dl className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-2 bg-surface px-5 py-6">
          <dt className="text-body-sm order-2 text-ink-muted">{fact.label}</dt>
          <dd className="text-title order-1 text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
