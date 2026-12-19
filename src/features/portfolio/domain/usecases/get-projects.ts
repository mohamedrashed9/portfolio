import type { Locale } from "../entities/locale";
import type { Project } from "../entities/project";
import type { PortfolioRepository } from "../repositories/portfolio-repository";

export interface GetProjectsOptions {
  repository: PortfolioRepository;
  locale: Locale;
}

/** Loads the showcased projects, in display order, in the requested language. */
export function getProjects({ repository, locale }: GetProjectsOptions): Promise<Project[]> {
  return repository.getProjects(locale);
}
