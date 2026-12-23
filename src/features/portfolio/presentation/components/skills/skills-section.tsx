import type { SkillGroup } from "../../../domain/entities/profile";
import type { UiCopy } from "../../i18n/ui-copy";
import { SectionHeading } from "../shared/section-heading";

interface SkillsSectionProps {
  skills: SkillGroup[];
  copy: UiCopy["skills"];
}

/** Dark band that groups the tools and practices I work with. */
export function SkillsSection({ skills, copy }: SkillsSectionProps) {
  return (
    <section id="skills" className="scroll-mt-16 bg-night py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} tone="night" />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.label} className="flex flex-col gap-4 bg-night p-6">
              <h3 className="text-eyebrow text-on-night-muted">{group.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="text-body-sm rounded-full border border-night-line px-3 py-1 text-on-night">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
