import "server-only";
import type { Metadata } from "next";
import type { Locale } from "./domain/entities/locale";
import { portfolioRepository } from "./data/repositories/portfolio-repository-impl";
import { getProfile } from "./domain/usecases/get-profile";
import { getProjects } from "./domain/usecases/get-projects";

/** Loads the profile through its use case, wired to the static repository. */
export function loadProfile(locale: Locale) {
  return getProfile({ repository: portfolioRepository, locale });
}

/** Loads the projects through their use case, wired to the static repository. */
export function loadProjects(locale: Locale) {
  return getProjects({ repository: portfolioRepository, locale });
}

const pagePaths: Record<Locale, string> = { en: "/", ar: "/ar" };

const pageText: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Mohamed Rashed — Frontend Developer",
    description:
      "Frontend developer building bilingual, production-ready web apps with Next.js, React and TypeScript.",
    ogDescription: "Bilingual, production-ready web apps with Next.js, React and TypeScript.",
  },
  ar: {
    title: "محمد راشد — مطوّر واجهات أمامية",
    description: "مطوّر واجهات أمامية ببني تطبيقات ويب بلغتين وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
    ogDescription: "تطبيقات ويب بلغتين وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
  },
};

/** Page metadata for one language, with hreflang links that tie the English and Arabic pages together. */
export function buildPortfolioMetadata(locale: Locale): Metadata {
  const text = pageText[locale];
  return {
    title: text.title,
    description: text.description,
    alternates: {
      canonical: pagePaths[locale],
      languages: { en: pagePaths.en, ar: pagePaths.ar, "x-default": pagePaths.en },
    },
    openGraph: {
      title: text.title,
      description: text.ogDescription,
      images: ["/projects/bisku-home.jpg"],
      type: "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
  };
}

export type { Locale } from "./domain/entities/locale";
export { PortfolioView } from "./presentation/components/portfolio-view";
