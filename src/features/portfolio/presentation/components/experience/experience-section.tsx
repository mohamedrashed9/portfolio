import type { Profile } from "../../../domain/entities/profile";
import { SectionHeading } from "../shared/section-heading";
import { TimelineItem } from "./timeline-item";

interface ExperienceSectionProps {
  profile: Profile;
}

/** Work experience next to education and spoken languages. */
export function ExperienceSection({ profile }: ExperienceSectionProps) {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-24 sm:px-8">
      <SectionHeading eyebrow="03 · Experience" title="Where I've been building." />
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-eyebrow mb-4 text-ink-muted">Experience</h3>
          <ul>
            {profile.experience.map((entry) => (
              <TimelineItem key={entry.title + entry.place} entry={entry} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-eyebrow mb-4 text-ink-muted">Education</h3>
          <ul>
            {profile.education.map((entry) => (
              <TimelineItem key={entry.title} entry={entry} />
            ))}
          </ul>
          <h3 className="text-eyebrow mt-10 mb-4 text-ink-muted">Languages</h3>
          <p className="text-body border-t border-line pt-6 text-ink">{profile.languages.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
