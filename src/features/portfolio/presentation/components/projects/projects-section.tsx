import type { Project } from "../../../domain/entities/project";
import { SectionHeading } from "../shared/section-heading";
import { ProjectCard } from "./project-card";

interface ProjectsSectionProps {
  projects: Project[];
}

/** The "Selected work" section listing every project. */
export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="work" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-20 sm:px-8">
      <SectionHeading eyebrow="01 · Selected work" title="Real products, shipped in two languages." />
      {projects.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} />
      ))}
    </section>
  );
}
