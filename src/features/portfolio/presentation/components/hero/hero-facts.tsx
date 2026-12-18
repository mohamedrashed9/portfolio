const facts = [
  { value: "3", label: "Shipped projects" },
  { value: "EN + AR", label: "Bilingual, right-to-left" },
  { value: "200+", label: "UI tests on one app" },
  { value: "13", label: "Feature slices in production" },
];

/** A row of short, checkable numbers under the hero. */
export function HeroFacts() {
  return (
    <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
      {facts.map((fact) => (
        <div key={fact.label} className="flex flex-col gap-2 bg-surface px-5 py-6">
          <dt className="text-body-sm order-2 text-ink-muted">{fact.label}</dt>
          <dd className="text-title order-1 text-ink">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
