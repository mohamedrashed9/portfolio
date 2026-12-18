import type { Profile } from "../entities/profile";
import type { Project } from "../entities/project";

export interface PortfolioRepository {
  getProfile(): Promise<Profile>;
  getProjects(): Promise<Project[]>;
}
