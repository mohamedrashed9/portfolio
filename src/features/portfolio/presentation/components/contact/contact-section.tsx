import type { Profile } from "../../../domain/entities/profile";
import type { UiCopy } from "../../i18n/ui-copy";
import { ButtonLink } from "../shared/button-link";

interface ContactSectionProps {
  profile: Profile;
  copy: UiCopy["contact"];
  downloadCv: string;
}

/** Closing call to action with the email, GitHub, LinkedIn and CV, followed by the footer line. */
export function ContactSection({ profile, copy, downloadCv }: ContactSectionProps) {
  const year = 2026;

  return (
    <footer id="contact" className="scroll-mt-16 bg-night text-on-night">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-eyebrow mb-6 text-on-night-muted">{copy.eyebrow}</p>
        <h2 className="text-display-xl max-w-4xl">{copy.title}</h2>
        <a
          href={`mailto:${profile.email}`}
          dir="ltr"
          className="text-lead link-underline mt-8 sm:mt-10 inline-block break-all text-on-night"
        >
          {profile.email}
        </a>
        <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
          <ButtonLink href={profile.githubUrl} variant="ghost-night" external>
            {copy.github}
          </ButtonLink>
          <ButtonLink href={profile.linkedinUrl} variant="ghost-night" external>
            {copy.linkedin}
          </ButtonLink>
          <ButtonLink href={profile.cvUrl} variant="ghost-night" download>
            {downloadCv}
          </ButtonLink>
        </div>
      </div>
      <div className="border-t border-night-line">
        <p className="text-body-sm mx-auto max-w-7xl px-5 py-6 text-on-night-muted sm:px-8">
          © {year} {profile.name} · {copy.builtWith}
        </p>
      </div>
    </footer>
  );
}
