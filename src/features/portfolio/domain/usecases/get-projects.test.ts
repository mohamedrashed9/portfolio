import { describe, expect, it } from "vitest";
import { portfolioRepository } from "../../data/repositories/portfolio-repository-impl";
import { getProfile } from "./get-profile";
import { getProjects } from "./get-projects";

describe("getProjects", () => {
  it("never offers the Memories Map source code, since it is private", async () => {
    const projects = await getProjects({ repository: portfolioRepository, locale: "en" });
    const memoriesMap = projects.find((project) => project.slug === "memories-map");

    expect(memoriesMap).toBeDefined();
    expect(memoriesMap?.links.map((link) => link.label)).not.toContain("Source code");
    expect(memoriesMap?.links).toEqual([
      { label: "Screenshots", href: "https://github.com/mohamedrashed9/Memories-map" },
    ]);
    expect(memoriesMap?.note).toMatch(/source code is private/i);
  });

  it("serves the same projects, in the same order and with the same links, in Arabic", async () => {
    const english = await getProjects({ repository: portfolioRepository, locale: "en" });
    const arabic = await getProjects({ repository: portfolioRepository, locale: "ar" });

    expect(arabic.map((project) => project.slug)).toEqual(english.map((project) => project.slug));
    expect(arabic.map((project) => project.links.map((link) => link.href))).toEqual(
      english.map((project) => project.links.map((link) => link.href)),
    );
    expect(arabic.map((project) => project.screenshots.map((shot) => shot.src))).toEqual(
      english.map((project) => project.screenshots.map((shot) => shot.src)),
    );
    for (const project of arabic) {
      expect(project.summary).toMatch(/[\u0600-\u06FF]/);
    }
  });
});

describe("getProfile", () => {
  it("returns the profile written in Arabic for the Arabic locale", async () => {
    const profile = await getProfile({ repository: portfolioRepository, locale: "ar" });

    expect(profile.name).toBe("محمد راشد");
    expect(profile.headline).toMatch(/[\u0600-\u06FF]/);
    expect(profile.email).toBe("mohamed.rashed.dev@gmail.com");
  });
});
