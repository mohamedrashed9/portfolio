import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { ProjectScreenshot } from "../../../domain/entities/project";
import { ProjectGallery } from "./project-gallery";

afterEach(cleanup);

const phone = (name: string): ProjectScreenshot => ({
  src: `/projects/${name}.png`,
  alt: name,
  width: 1082,
  height: 2202,
  kind: "mobile",
});

describe("Project gallery", () => {
  it("shows only the designed cover when a project has one", () => {
    const cover: ProjectScreenshot = {
      src: "/projects/app-cover.jpg",
      alt: "App cover",
      width: 2400,
      height: 1650,
      kind: "cover",
    };

    render(<ProjectGallery screenshots={[phone("home"), phone("chat"), cover]} />);

    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAccessibleName("App cover");
  });

  it("shows a row of phones when there is no cover or desktop shot", () => {
    render(<ProjectGallery screenshots={[phone("home"), phone("chat")]} />);

    expect(screen.getAllByRole("img").map((image) => image.getAttribute("alt"))).toEqual(["home", "chat"]);
  });
});
