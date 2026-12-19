import type { Metadata } from "next";
import { RootDocument } from "@/core/components/root-document";
import { getSiteUrl } from "@/core/config/site-url";
import { buildPortfolioMetadata } from "@/features/portfolio/server";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  ...buildPortfolioMetadata("en"),
};

/** Root layout of the English pages: left-to-right document with the shared fonts and theme. */
export default function EnglishLayout({ children }: LayoutProps<"/">) {
  return (
    <RootDocument lang="en" dir="ltr">
      {children}
    </RootDocument>
  );
}
