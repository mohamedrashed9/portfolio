import type { Profile } from "../../../domain/entities/profile";
import { ButtonLink } from "../shared/button-link";
import { HeroFacts } from "./hero-facts";

interface HeroSectionProps {
  profile: Profile;
}

/** Opening section: role, headline, short intro and the main ways to get in touch. */
export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-20 pb-24 sm:px-8 sm:pt-28">
      <p className="text-eyebrow mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-ink-muted">
        <span className="inline-flex items-center gap-2 text-accent">
          <span className="size-2 rounded-full bg-accent" aria-hidden />
          {profile.availability}
        </span>
        <span aria-hidden>·</span>
        <span>{profile.location}</span>
      </p>
      <h1 className="text-display-xl max-w-5xl text-ink">
        {profile.name}, <span className="text-accent italic">{profile.role.toLowerCase()}</span>.
      </h1>
      <p className="text-lead mt-8 max-w-3xl text-ink">{profile.headline}</p>
      <p className="text-body mt-4 max-w-2xl text-ink-muted">{profile.intro}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="#work">See my work</ButtonLink>
        <ButtonLink href={`mailto:${profile.email}`} variant="secondary">
          Email me
        </ButtonLink>
        <ButtonLink href={profile.githubUrl} variant="secondary" external>
          GitHub
        </ButtonLink>
      </div>
      <HeroFacts />
    </section>
  );
}
