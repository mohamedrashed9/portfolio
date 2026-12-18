import type { Project } from "../../../domain/entities/project";
import { ProjectGallery } from "./project-gallery";
import { ProjectLinks } from "./project-links";

interface ProjectCardProps {
  project: Project;
  index: number;
}

/** One project: gallery on one side, story, highlights and stack on the other. */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const isReversed = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid items-center gap-10 border-t border-line py-16 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-7 ${isReversed ? "lg:order-2" : ""}`}>
        <ProjectGallery screenshots={project.screenshots} />
      </div>
      <div className={`flex flex-col gap-6 lg:col-span-5 ${isReversed ? "lg:order-1" : ""}`}>
        <p className="text-eyebrow text-ink-faint">
          {number} · {project.context}
        </p>
        <div className="flex flex-col gap-2">
          <h3 className="text-display-lg text-ink">{project.name}</h3>
          <p className="text-lead text-accent">{project.tagline}</p>
        </div>
        <p className="text-body text-ink-muted">{project.summary}</p>
        <ul className="flex flex-col gap-3">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="text-body-sm flex gap-3 text-ink">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {highlight}
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} className="text-body-sm rounded-full border border-line bg-surface px-3 py-1 text-ink-muted">
              {tech}
            </li>
          ))}
        </ul>
        <ProjectLinks links={project.links} note={project.note} />
      </div>
    </article>
  );
}
