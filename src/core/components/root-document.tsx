import type { ReactNode } from "react";
import { cairo, geistMono, geistSans } from "../config/fonts";

interface RootDocumentProps {
  lang: string;
  dir: "ltr" | "rtl";
  children: ReactNode;
}

/** The <html> and <body> shell shared by every root layout, with the fonts and the text direction. */
export function RootDocument({ lang, dir, children }: RootDocumentProps) {
  return (
    <html
      lang={lang}
      dir={dir}
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
