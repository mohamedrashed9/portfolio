import { describe, expect, it } from "vitest";
import { portfolioRepository } from "../../data/repositories/portfolio-repository-impl";
import { getProfile } from "./get-profile";

describe("getProfile", () => {
  it.each([
    { locale: "en" as const, russian: /Russian/ },
    { locale: "ar" as const, russian: /الروسي/ },
    { locale: "ru" as const, russian: /русском/ },
  ])("says in $locale that he builds apps in Russian as well", async ({ locale, russian }) => {
    const profile = await getProfile({ repository: portfolioRepository, locale });

    expect(profile.headline).not.toMatch(/bilingual|بلغتين|двуязычн/i);
    expect(profile.intro).toMatch(russian);
  });
});
