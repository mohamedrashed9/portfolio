import type { Project } from "../../../domain/entities/project";
import type { UiCopy } from "../../i18n/ui-copy";
import { SectionHeading } from "../shared/section-heading";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
  projects: Project[];
  copy: UiCopy["work"];
}

/** The "Selected work" section listing every project. */
export function ProjectsSection({ projects, copy }: ProjectsSectionProps) {
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-12 sm:px-8 sm:py-20">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} stackLabel={copy.stackLabel} />
      ))}
    </section>
  );
}
