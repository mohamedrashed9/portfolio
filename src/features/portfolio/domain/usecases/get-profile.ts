import type { Locale } from "../entities/locale";
import type { Profile } from "../entities/profile";
import type { PortfolioRepository } from "../repositories/portfolio-repository";

export interface GetProfileOptions {
  repository: PortfolioRepository;
  locale: Locale;
}

/** Loads the owner's profile (intro, skills, experience) in the requested language. */
export function getProfile({ repository, locale }: GetProfileOptions): Promise<Profile> {
  return repository.getProfile(locale);
}
