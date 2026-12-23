/** The classes that dress a project card in its own brand color. */
export interface ProjectTheme {
  /** Paints the panel behind the screenshots. */
  backdrop: string;
  /** Colors text the visitor selects inside the card. */
  selection: string;
}

const themeBySlug: Record<string, ProjectTheme> = {
  "bisku-market": { backdrop: "backdrop-bisku", selection: "selection:bg-select-bisku selection:text-surface" },
  mizan: { backdrop: "backdrop-mizan", selection: "selection:bg-select-mizan selection:text-ink" },
  "memories-map": { backdrop: "backdrop-memories", selection: "selection:bg-select-memories selection:text-surface" },
};

const defaultTheme: ProjectTheme = { backdrop: "bg-accent-soft", selection: "" };

/** Returns a project's brand classes, or the site's own look when the project has none. */
export function projectTheme(slug: string): ProjectTheme {
  return themeBySlug[slug] ?? defaultTheme;
}
