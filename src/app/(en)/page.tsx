import { PortfolioView } from "@/features/portfolio/server";

/** English home route: the whole portfolio lives on one page. */
export default function HomePage() {
  return <PortfolioView locale="en" />;
}
