import type { Profile } from "../entities/profile";
import type { PortfolioRepository } from "../repositories/portfolio-repository";

/** Loads the owner's profile (intro, skills, experience) from the repository. */
export function getProfile(repository: PortfolioRepository): Promise<Profile> {
  return repository.getProfile();
}
