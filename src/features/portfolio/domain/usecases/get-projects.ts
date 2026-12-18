import type { Project } from "../entities/project";
import type { PortfolioRepository } from "../repositories/portfolio-repository";

/** Loads the showcased projects in the order they should be presented. */
export function getProjects(repository: PortfolioRepository): Promise<Project[]> {
  return repository.getProjects();
}
