import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { portfolioRepository } from "../../../data/repositories/portfolio-repository-impl";
import { getProfile } from "../../../domain/usecases/get-profile";
import { getUiCopy } from "../../i18n/ui-copy";
import { HeroSection } from "./hero-section";

afterEach(cleanup);

describe("Name link in the header", () => {
  // Browsers scroll "#top" to the very top of the page only when no element is called "top";
  // an element with that id would stop the scroll below the sticky header instead.
  it("scrolls to the very top because the hero is not the #top target", async () => {
    const profile = await getProfile({ repository: portfolioRepository, locale: "en" });

    const { container } = render(<HeroSection profile={profile} copy={getUiCopy("en").hero} />);

    expect(container.querySelector("#top")).toBeNull();
  });
});
