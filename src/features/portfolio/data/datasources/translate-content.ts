import type { SkillGroup } from "../../domain/entities/profile";
import type { Project } from "../../domain/entities/project";

/** The words of one project in another language; facts (slug, links, images, stack) come from English. */
export type ProjectText = Pick<Project, "tagline" | "context" | "summary" | "highlights" | "note"> & {
  screenshotAlts: string[];
  linkLabels: string[];
};

export interface SkillLabels {
  groups: Record<string, string>;
  items: Record<string, string>;
}

/** Translates the English skill groups, keeping every group and tool in the same order; tool names stay as they are. */
export function translateSkills(skills: SkillGroup[], labels: SkillLabels): SkillGroup[] {
  return skills.map((group) => ({
    label: labels.groups[group.label] ?? group.label,
    items: group.items.map((item) => labels.items[item] ?? item),
  }));
}

/** Builds translated projects from the English ones, so slugs, links and images never drift apart between languages. */
export function translateProjects(projects: Project[], texts: Record<string, ProjectText>): Project[] {
  return projects.map((project) => {
    const text = texts[project.slug];
    if (!text) return project;
    return {
      ...project,
      tagline: text.tagline,
      context: text.context,
      summary: text.summary,
      highlights: text.highlights,
      note: text.note,
      screenshots: project.screenshots.map((shot, index) => ({ ...shot, alt: text.screenshotAlts[index] ?? shot.alt })),
      links: project.links.map((link, index) => ({ ...link, label: text.linkLabels[index] ?? link.label })),
    };
  });
}
