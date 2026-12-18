import type { PortfolioRepository } from "../../domain/repositories/portfolio-repository";
import { profileContent, projectsContent } from "../datasources/portfolio-content";

/** Serves the portfolio from the static content bundled with the site. */
export const portfolioRepository: PortfolioRepository = {
  /** Returns the owner's profile. */
  async getProfile() {
    return profileContent;
  },
  /** Returns the projects in display order. */
  async getProjects() {
    return projectsContent;
  },
};
