import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { portfolioRepository } from "../../data/repositories/portfolio-repository-impl";
import { getProfile } from "../../domain/usecases/get-profile";
import { getUiCopy } from "../i18n/ui-copy";
import { ContactSection } from "./contact/contact-section";
import { HeroSection } from "./hero/hero-section";

afterEach(cleanup);

const linkedinUrl = "https://www.linkedin.com/in/mohamed-rashed-dev";

describe("LinkedIn links", () => {
  it.each(["en", "ar", "ru"] as const)("link to the LinkedIn profile from the hero and the contact footer in %s", async (locale) => {
    const profile = await getProfile({ repository: portfolioRepository, locale });
    const copy = getUiCopy(locale);

    render(
      <>
        <HeroSection profile={profile} copy={copy.hero} />
        <ContactSection profile={profile} copy={copy.contact} downloadCv={copy.downloadCv} />
      </>,
    );

    const hero = screen.getByRole("heading", { level: 1 }).closest("section");
    const footer = screen.getByRole("contentinfo");
    for (const area of [hero, footer]) {
      expect(area).not.toBeNull();
      const link = within(area as HTMLElement).getByRole("link", { name: "LinkedIn" });
      expect(link).toHaveAttribute("href", linkedinUrl);
      expect(link).toHaveAttribute("target", "_blank");
    }
  });
});
