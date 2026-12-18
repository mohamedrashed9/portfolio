import type { Profile } from "../../../domain/entities/profile";
import { ButtonLink } from "../shared/button-link";

interface ContactSectionProps {
  profile: Profile;
}

/** Closing call to action with the email, GitHub and CV, followed by the footer line. */
export function ContactSection({ profile }: ContactSectionProps) {
  const year = 2026;

  return (
    <footer id="contact" className="scroll-mt-16 bg-night text-on-night">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <p className="text-eyebrow mb-6 text-on-night-muted">04 · Contact</p>
        <h2 className="text-display-xl max-w-4xl">Have a frontend role in mind? Let&apos;s talk.</h2>
        <a
          href={`mailto:${profile.email}`}
          className="text-lead mt-10 inline-block break-all text-on-night underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-soft"
        >
          {profile.email}
        </a>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href={profile.githubUrl} variant="ghost-night" external>
            GitHub
          </ButtonLink>
          <ButtonLink href={profile.cvUrl} variant="ghost-night" download>
            Download CV
          </ButtonLink>
        </div>
      </div>
      <div className="border-t border-night-line">
        <p className="text-body-sm mx-auto max-w-6xl px-5 py-6 text-on-night-muted sm:px-8">
          © {year} {profile.name} · Built with Next.js and Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
