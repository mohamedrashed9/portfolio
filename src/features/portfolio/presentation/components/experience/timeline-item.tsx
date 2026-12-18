import type { TimelineEntry } from "../../../domain/entities/profile";

interface TimelineItemProps {
  entry: TimelineEntry;
}

/** One job or degree: title, place, period and optional details. */
export function TimelineItem({ entry }: TimelineItemProps) {
  return (
    <li className="flex flex-col gap-3 border-t border-line py-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h4 className="text-title text-ink">{entry.title}</h4>
        <span className="text-eyebrow text-ink-faint">{entry.period}</span>
      </div>
      <p className="text-body-sm text-accent">{entry.place}</p>
      {entry.details.length > 0 && (
        <ul className="flex flex-col gap-2">
          {entry.details.map((detail) => (
            <li key={detail} className="text-body-sm text-ink-muted">
              {detail}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
