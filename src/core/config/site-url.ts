/** Public base URL of the site: Vercel's production domain, or localhost in development. */
export function getSiteUrl(): URL {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000");
}
