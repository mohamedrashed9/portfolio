import type { Locale } from "../../domain/entities/locale";
import type { Project } from "../../domain/entities/project";
import { loadProfile, loadProjects } from "../../server";
import { getUiCopy } from "../i18n/ui-copy";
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

interface PortfolioViewProps {
  locale: Locale;
}

/** Loads the portfolio content in one language and assembles every section of the page. */
export async function PortfolioView({ locale }: PortfolioViewProps) {
  const [profile, projects] = await Promise.all([loadProfile(locale), loadProjects(locale)]);
  const copy = getUiCopy(locale);

  return (
    <>
      <SiteHeader name={profile.name} cvUrl={profile.cvUrl} locale={locale} />
      <main>
        <HeroSection profile={profile} showcase={pickHeroShowcase(projects)} copy={copy.hero} />
        <ProjectsSection projects={projects} copy={copy.work} />
        <SkillsSection skills={profile.skills} copy={copy.skills} />
        <ExperienceSection profile={profile} copy={copy.experience} />
      </main>
      <ContactSection profile={profile} copy={copy.contact} downloadCv={copy.downloadCv} />
    </>
  );
}
