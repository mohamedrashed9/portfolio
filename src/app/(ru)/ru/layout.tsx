import type { Metadata } from "next";
import { RootDocument } from "@/core/components/root-document";
import { getSiteUrl } from "@/core/config/site-url";
import { buildPortfolioMetadata } from "@/features/portfolio/server";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  ...buildPortfolioMetadata("ru"),
};

/** Root layout of the Russian pages: left-to-right document with the Cyrillic fonts. */
export default function RussianLayout({ children }: LayoutProps<"/ru">) {
  return (
    <RootDocument lang="ru" dir="ltr">
      {children}
    </RootDocument>
  );
}
