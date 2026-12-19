import { PortfolioView } from "@/features/portfolio/server";

/** Russian home route: the same portfolio, translated into Russian. */
export default function RussianHomePage() {
  return <PortfolioView locale="ru" />;
}
