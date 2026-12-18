import { ButtonLink } from "../shared/button-link";

interface SiteHeaderProps {
  name: string;
  cvUrl: string;
}

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

/** Sticky top bar with the owner's initials, section links and the CV download. */
export function SiteHeader({ name, cvUrl }: SiteHeaderProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-label flex size-10 font-display tracking-wide items-center justify-center rounded-full bg-ink text-surface" aria-label={name}>
          {initials}
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-label text-ink-muted transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <ButtonLink href={cvUrl} variant="secondary" download>
          Download CV
        </ButtonLink>
      </div>
    </header>
  );
}
