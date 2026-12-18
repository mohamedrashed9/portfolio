import "server-only";
import { portfolioRepository } from "./data/repositories/portfolio-repository-impl";
import { getProfile } from "./domain/usecases/get-profile";
import { getProjects } from "./domain/usecases/get-projects";

/** Loads the profile through its use case, wired to the static repository. */
export function loadProfile() {
  return getProfile(portfolioRepository);
}

/** Loads the projects through their use case, wired to the static repository. */
export function loadProjects() {
  return getProjects(portfolioRepository);
}

export { PortfolioView } from "./presentation/components/portfolio-view";
