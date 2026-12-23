import type { Profile } from "../../../domain/entities/profile";
import type { ProjectScreenshot } from "../../../domain/entities/project";
import type { UiCopy } from "../../i18n/ui-copy";
import { ButtonLink } from "../shared/button-link";
import { HeroFacts } from "./hero-facts";
import { HeroPhoto } from "./hero-photo";
import { HeroShowcase } from "./hero-showcase";

interface HeroSectionProps {
  profile: Profile;
  showcase?: { desktop: ProjectScreenshot; phone: ProjectScreenshot };
  copy: UiCopy["hero"];
}

/** Opening section: photo, role, headline, intro and contact links, beside a preview of real work. */
export function HeroSection({ profile, showcase, copy }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-7xl px-5 pt-16 pb-24 sm:px-8 lg:pt-24">
      <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="@container lg:col-span-7">
          <p className="text-eyebrow mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink-muted">
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="size-2 rounded-full bg-accent" aria-hidden />
              {profile.availability}
            </span>
            <span aria-hidden>·</span>
            <span>{profile.location}</span>
          </p>
          {/* Phones stack the photo above the title so the title keeps the full width. */}
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <HeroPhoto photo={profile.photo} name={profile.name} />
            {/* Own container so the title scales to the width left beside the photo. */}
            <div className="@container w-full min-w-0 flex-1">
              <h1 className="text-display-hero text-ink">
                <span className="block">{profile.name}</span>
                <span className="block text-accent">{profile.role}</span>
              </h1>
            </div>
          </div>
          <p className="text-lead mt-8 max-w-2xl text-ink">{profile.headline}</p>
          <p className="text-body mt-4 max-w-2xl text-ink-muted">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#work">{copy.seeWork}</ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
              {copy.emailMe}
            </ButtonLink>
            <ButtonLink href={profile.githubUrl} variant="secondary" external>
              {copy.github}
            </ButtonLink>
            <ButtonLink href={profile.linkedinUrl} variant="secondary" external>
              {copy.linkedin}
            </ButtonLink>
          </div>
        </div>
        {showcase && (
          <div className="lg:col-span-5">
            <HeroShowcase desktop={showcase.desktop} phone={showcase.phone} />
          </div>
        )}
      </div>
      <HeroFacts facts={copy.facts} />
    </section>
  );
}
