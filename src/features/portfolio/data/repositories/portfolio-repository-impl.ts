import type { Locale } from "../../domain/entities/locale";
import type { Profile } from "../../domain/entities/profile";
import type { Project } from "../../domain/entities/project";
import type { PortfolioRepository } from "../../domain/repositories/portfolio-repository";
import { profileContentAr, projectsContentAr } from "../datasources/portfolio-content-ar";
import { profileContentEn, projectsContentEn } from "../datasources/portfolio-content-en";
import { profileContentRu, projectsContentRu } from "../datasources/portfolio-content-ru";

const profiles: Record<Locale, Profile> = { en: profileContentEn, ar: profileContentAr, ru: profileContentRu };
const projects: Record<Locale, Project[]> = { en: projectsContentEn, ar: projectsContentAr, ru: projectsContentRu };

/** Serves the portfolio from the static content bundled with the site, one copy per language. */
export const portfolioRepository: PortfolioRepository = {
  /** Returns the owner's profile in the given language. */
  async getProfile(locale) {
    return profiles[locale];
  },
  /** Returns the projects in display order, in the given language. */
  async getProjects(locale) {
    return projects[locale];
  },
};
