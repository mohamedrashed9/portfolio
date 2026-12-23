/** How a screenshot is shown: in a browser window, in a phone, or as a ready-made cover image. */
export type ScreenshotKind = "desktop" | "mobile" | "cover";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: ScreenshotKind;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  context: string;
  summary: string;
  highlights: string[];
  stack: string[];
  screenshots: ProjectScreenshot[];
  links: ProjectLink[];
  note?: string;
}
