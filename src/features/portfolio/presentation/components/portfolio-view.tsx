import type { Project } from "../../domain/entities/project";
import { loadProfile, loadProjects } from "../../server";
import { ContactSection } from "./contact/contact-section";
import { ExperienceSection } from "./experience/experience-section";
import { HeroSection } from "./hero/hero-section";
import { ProjectsSection } from "./projects/projects-section";
import { SiteHeader } from "./site-header/site-header";
import { SkillsSection } from "./skills/skills-section";

/** Picks a desktop shot and a phone shot from two different projects for the hero preview. */
function pickHeroShowcase(projects: Project[]) {
  const desktopProject = projects.find((project) => project.screenshots.some((shot) => shot.kind === "desktop"));
  const desktop = desktopProject?.screenshots.find((shot) => shot.kind === "desktop");
  const phone = projects
    .filter((project) => project !== desktopProject)
    .flatMap((project) => project.screenshots)
    .find((shot) => shot.kind === "mobile");
  return desktop && phone ? { desktop, phone } : undefined;
}

/** Loads the portfolio content and assembles every section of the page. */
export async function PortfolioView() {
  const [profile, projects] = await Promise.all([loadProfile(), loadProjects()]);

  return (
    <>
      <SiteHeader name={profile.name} cvUrl={profile.cvUrl} />
      <main>
        <HeroSection profile={profile} showcase={pickHeroShowcase(projects)} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={profile.skills} />
        <ExperienceSection profile={profile} />
      </main>
      <ContactSection profile={profile} />
    </>
  );
}
