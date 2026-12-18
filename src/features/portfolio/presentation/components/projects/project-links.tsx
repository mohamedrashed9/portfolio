import type { ProjectLink } from "../../../domain/entities/project";

interface ProjectLinksProps {
  links: ProjectLink[];
  note?: string;
}

/** External links for a project, plus a short note on what can be shown. */
export function ProjectLinks({ links, note }: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="text-label link-underline inline-flex items-center gap-1.5 text-ink"
        >
          {link.label}
          <span aria-hidden>↗</span>
        </a>
      ))}
      {note && <span className="text-body-sm text-ink-faint">{note}</span>}
    </div>
  );
}
