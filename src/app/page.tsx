import { PortfolioView } from "@/features/portfolio/server";

/** Home route: the whole portfolio lives on one page. */
export default function HomePage() {
  return <PortfolioView />;
}
