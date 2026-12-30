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

describe("project covers", () => {
  it.each(["en", "ar", "ru"] as const)("gives every project one ready-made cover, described in its language (%s)", async (locale) => {
    const projects = await getProjects({ repository: portfolioRepository, locale });
    const scripts = { en: /[A-Za-z]/, ar: /[\u0600-\u06FF]/, ru: /[\u0400-\u04FF]/ };

    for (const project of projects) {
      const covers = project.screenshots.filter((shot) => shot.kind === "cover");
      expect(covers, project.slug).toHaveLength(1);
      expect(covers[0].alt).toMatch(scripts[locale]);
    }
  });
});

describe("getProjects in Russian", () => {
  it("serves the same projects, in the same order and with the same links, in Russian", async () => {
    const english = await getProjects({ repository: portfolioRepository, locale: "en" });
    const russian = await getProjects({ repository: portfolioRepository, locale: "ru" });

    expect(russian.map((project) => project.slug)).toEqual(english.map((project) => project.slug));
    expect(russian.map((project) => project.links.map((link) => link.href))).toEqual(
      english.map((project) => project.links.map((link) => link.href)),
    );
    for (const project of russian) {
      expect(project.summary).toMatch(/[\u0400-\u04FF]/);
      expect(project.highlights.every((highlight) => /[\u0400-\u04FF]/.test(highlight))).toBe(true);
    }
  });
});

describe("getProfile", () => {
  it("returns the profile written in Russian for the Russian locale", async () => {
    const profile = await getProfile({ repository: portfolioRepository, locale: "ru" });

    expect(profile.name).toBe("Мохамед Рашед");
    expect(profile.headline).toMatch(/[\u0400-\u04FF]/);
    expect(profile.email).toBe("mohamed.rashed.dev@gmail.com");
  });

  it("returns the profile written in Arabic for the Arabic locale", async () => {
    const profile = await getProfile({ repository: portfolioRepository, locale: "ar" });

    expect(profile.name).toBe("محمد راشد");
    expect(profile.headline).toMatch(/[\u0600-\u06FF]/);
    expect(profile.email).toBe("mohamed.rashed.dev@gmail.com");
  });
});
