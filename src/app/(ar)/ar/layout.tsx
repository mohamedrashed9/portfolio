import type { Metadata } from "next";
import { RootDocument } from "@/core/components/root-document";
import { getSiteUrl } from "@/core/config/site-url";
import { buildPortfolioMetadata } from "@/features/portfolio/server";
import "../../globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  ...buildPortfolioMetadata("ar"),
};

/** Root layout of the Arabic pages: right-to-left document with an Arabic font. */
export default function ArabicLayout({ children }: LayoutProps<"/ar">) {
  return (
    <RootDocument lang="ar" dir="rtl">
      {children}
    </RootDocument>
  );
}
