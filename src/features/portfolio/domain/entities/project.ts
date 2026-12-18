/** How a screenshot should be framed: a desktop browser window or a phone. */
export type ScreenshotKind = "desktop" | "mobile";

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
