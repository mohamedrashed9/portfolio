import { loadProfile, loadProjects } from "../../server";
import { ContactSection } from "./contact/contact-section";
import { ExperienceSection } from "./experience/experience-section";
import { HeroSection } from "./hero/hero-section";
import { ProjectsSection } from "./projects/projects-section";
import { SiteHeader } from "./site-header/site-header";
import { SkillsSection } from "./skills/skills-section";

/** Loads the portfolio content and assembles every section of the page. */
export async function PortfolioView() {
  const [profile, projects] = await Promise.all([loadProfile(), loadProjects()]);

  return (
    <>
      <SiteHeader name={profile.name} cvUrl={profile.cvUrl} />
      <main>
        <HeroSection profile={profile} />
        <ProjectsSection projects={projects} />
        <SkillsSection skills={profile.skills} />
        <ExperienceSection profile={profile} />
      </main>
      <ContactSection profile={profile} />
    </>
  );
}
