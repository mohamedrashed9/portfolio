interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  tone?: "light" | "night";
}

/** The numbered eyebrow and serif title that open each section. */
export function SectionHeading({ eyebrow, title, tone = "light" }: SectionHeadingProps) {
  const isNight = tone === "night";
  return (
    <div className="mb-12 flex flex-col gap-4">
      <p className={`text-eyebrow ${isNight ? "text-on-night-muted" : "text-accent"}`}>{eyebrow}</p>
      <h2 className={`text-display-lg max-w-3xl ${isNight ? "text-on-night" : "text-ink"}`}>{title}</h2>
    </div>
  );
}
