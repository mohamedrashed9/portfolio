import { PortfolioView } from "@/features/portfolio/server";

/** Arabic home route: the same portfolio, translated and laid out right to left. */
export default function ArabicHomePage() {
  return <PortfolioView locale="ar" />;
}
