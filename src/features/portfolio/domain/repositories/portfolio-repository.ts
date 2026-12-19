import type { Locale } from "../entities/locale";
import type { Profile } from "../entities/profile";
import type { Project } from "../entities/project";

export interface PortfolioRepository {
  getProfile(locale: Locale): Promise<Profile>;
  getProjects(locale: Locale): Promise<Project[]>;
}
