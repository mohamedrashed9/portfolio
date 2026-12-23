/** The panel color behind each project's screenshots, so every project shows in its own brand color. */
const backdropBySlug: Record<string, string> = {
  "bisku-market": "backdrop-bisku",
  mizan: "backdrop-mizan",
  "memories-map": "backdrop-memories",
};

/** Returns the backdrop class for a project, or the soft accent panel when it has no color of its own. */
export function galleryBackdrop(slug: string): string {
  return backdropBySlug[slug] ?? "bg-accent-soft";
}
