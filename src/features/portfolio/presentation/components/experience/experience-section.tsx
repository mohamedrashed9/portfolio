import type { Profile } from "../../../domain/entities/profile";
import type { UiCopy } from "../../i18n/ui-copy";
import { SectionHeading } from "../shared/section-heading";
import { TimelineItem } from "./timeline-item";

interface ExperienceSectionProps {
  profile: Profile;
  copy: UiCopy["experience"];
}

/** Work experience next to education and spoken languages. */
export function ExperienceSection({ profile, copy }: ExperienceSectionProps) {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-16 sm:px-8 sm:py-24">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-2">
        <div>
          <h3 className="text-eyebrow mb-4 text-ink-muted">{copy.experience}</h3>
          <ul>
            {profile.experience.map((entry) => (
              <TimelineItem key={entry.title + entry.place} entry={entry} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-eyebrow mb-4 text-ink-muted">{copy.education}</h3>
          <ul>
            {profile.education.map((entry) => (
              <TimelineItem key={entry.title} entry={entry} />
            ))}
          </ul>
          <h3 className="text-eyebrow mt-10 mb-4 text-ink-muted">{copy.languages}</h3>
          <p className="text-body border-t border-line pt-6 text-ink">{profile.languages.join(" · ")}</p>
        </div>
      </div>
    </section>
  );
}
