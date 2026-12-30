import type { Locale } from "../../domain/entities/locale";
import { loadProfile, loadProjects } from "../../server";
import { getUiCopy } from "../i18n/ui-copy";
import { ContactSection } from "./contact/contact-section";
import { ExperienceSection } from "./experience/experience-section";
import { HeroSection } from "./hero/hero-section";
import { ProjectsSection } from "./projects/projects-section";
import { SiteHeader } from "./site-header/site-header";
import { SkillsSection } from "./skills/skills-section";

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
        <HeroSection profile={profile} copy={copy.hero} />
        <ProjectsSection projects={projects} copy={copy.work} />
        <SkillsSection skills={profile.skills} copy={copy.skills} />
        <ExperienceSection profile={profile} copy={copy.experience} />
      </main>
      <ContactSection profile={profile} copy={copy.contact} downloadCv={copy.downloadCv} />
    </>
  );
}
