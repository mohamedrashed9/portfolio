import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HeroShowcase } from "./hero-showcase";

afterEach(cleanup);

describe("Hero showcase", () => {
  it("shows the work preview as one image", () => {
    const { container } = render(<HeroShowcase />);

    expect(container.querySelectorAll("img")).toHaveLength(1);
  });
});
