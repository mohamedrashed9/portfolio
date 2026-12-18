import { ButtonLink } from "../shared/button-link";
import { CodeMark } from "./code-mark";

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

/** Sticky top bar with the code logo, section links and the CV download. */
export function SiteHeader({ name, cvUrl }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-night-line bg-night">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-night-line text-on-night transition-colors group-hover:border-accent group-hover:bg-accent">
            <CodeMark className="size-5" />
          </span>
          <span className="text-body whitespace-nowrap font-semibold tracking-tight text-on-night sm:text-title">{name}</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-label text-on-night-muted transition-colors hover:text-on-night">
              {item.label}
            </a>
          ))}
        </nav>
        <ButtonLink href={cvUrl} variant="ghost-night" download>
          Download CV
        </ButtonLink>
      </div>
    </header>
  );
}
