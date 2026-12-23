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
          {/*
            Phones: the photo sits beside the status line and the title takes the full width below.
            Wider screens: the status line moves on top and the photo sits beside the title.
          */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8">
            <HeroPhoto photo={profile.photo} name={profile.name} />
            <p className="text-eyebrow flex min-w-0 flex-1 flex-col gap-2 text-ink-muted sm:order-first sm:w-full sm:flex-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <span className="inline-flex items-center gap-2 text-accent">
                <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden />
                {profile.availability}
              </span>
              <span className="hidden sm:inline" aria-hidden>
                ·
              </span>
              <span className="ps-4 sm:ps-0">{profile.location}</span>
            </p>
            {/* Own container so the title scales to the width it gets. */}
            <div className="@container w-full min-w-0 sm:w-auto sm:flex-1">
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
