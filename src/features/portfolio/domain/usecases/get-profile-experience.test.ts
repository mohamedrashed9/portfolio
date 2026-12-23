import { describe, expect, it } from "vitest";
import { portfolioRepository } from "../../data/repositories/portfolio-repository-impl";
import { getProfile } from "./get-profile";

describe("getProfile experience", () => {
  it.each(["en", "ar", "ru"] as const)("lists Trent in %s with its start year only, after Bisku", async (locale) => {
    const profile = await getProfile({ repository: portfolioRepository, locale });
    const places = profile.experience.map((entry) => entry.place);
    const trent = profile.experience.find((entry) => entry.place.startsWith("Trent"));

    expect(places.findIndex((place) => place.startsWith("Bisku"))).toBe(0);
    expect(places.findIndex((place) => place.startsWith("Trent"))).toBe(1);
    expect(trent?.period).toBe("2026");
    expect(trent?.details).toHaveLength(1);
  });
});
