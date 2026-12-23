import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { portfolioRepository } from "../../../data/repositories/portfolio-repository-impl";
import { getProfile } from "../../../domain/usecases/get-profile";
import { getUiCopy } from "../../i18n/ui-copy";
import { HeroSection } from "./hero-section";

afterEach(cleanup);

describe("Hero photo", () => {
  it.each(["en", "ar", "ru"] as const)("shows the owner's photo named after him in %s", async (locale) => {
    const profile = await getProfile({ repository: portfolioRepository, locale });

    render(<HeroSection profile={profile} copy={getUiCopy(locale).hero} />);

    const photo = screen.getByRole("img", { name: profile.name });
    expect(decodeURIComponent(photo.getAttribute("src") ?? "")).toContain("/mohamed-rashed-portrait.jpg");
  });
});
