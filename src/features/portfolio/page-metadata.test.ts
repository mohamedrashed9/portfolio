import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { buildPortfolioMetadata } from "./server";

vi.mock("server-only", () => ({}));

describe("link preview image", () => {
  it.each(["en", "ar", "ru"] as const)("shows the portfolio itself, not one project, on the %s page", (locale) => {
    const images = buildPortfolioMetadata(locale).openGraph?.images;

    expect(images).toEqual([
      {
        url: "/portfolio-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed Rashed, Frontend Developer: portfolio home page",
      },
    ]);
  });

  it("points at a file that ships with the site", () => {
    expect(existsSync(join(process.cwd(), "public", "portfolio-preview.jpg"))).toBe(true);
  });
});
