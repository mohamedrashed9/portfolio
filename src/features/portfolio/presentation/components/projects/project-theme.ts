/** The classes that dress a project card in its own brand color. */
export interface ProjectTheme {
  /** Paints the panel behind the screenshots. */
  backdrop: string;
  /** Colors the tagline under the project name. */
  accentText: string;
  /** Colors the dots in front of the highlights. */
  bullet: string;
  /** Colors text the visitor selects inside the card. */
  selection: string;
}

const themeBySlug: Record<string, ProjectTheme> = {
  "bisku-market": {
    backdrop: "backdrop-bisku",
    accentText: "text-brand-bisku",
    bullet: "bg-brand-bisku",
    selection: "selection:bg-brand-bisku selection:text-surface",
  },
  mizan: {
    backdrop: "backdrop-mizan",
    accentText: "text-brand-mizan",
    bullet: "bg-brand-mizan",
    selection: "selection:bg-brand-mizan selection:text-surface",
  },
  "memories-map": {
    backdrop: "backdrop-memories",
    accentText: "text-brand-memories",
    bullet: "bg-brand-memories",
    selection: "selection:bg-brand-memories selection:text-surface",
  },
};

const defaultTheme: ProjectTheme = { backdrop: "bg-accent-soft", accentText: "text-accent", bullet: "bg-accent", selection: "" };

/** Returns a project's brand classes, or the site's own look when the project has none. */
export function projectTheme(slug: string): ProjectTheme {
  return themeBySlug[slug] ?? defaultTheme;
}
