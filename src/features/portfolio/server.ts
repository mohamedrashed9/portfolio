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

const pagePaths: Record<Locale, string> = { en: "/", ar: "/ar", ru: "/ru" };
const openGraphLocales: Record<Locale, string> = { en: "en_US", ar: "ar_EG", ru: "ru_RU" };

const pageText: Record<Locale, { title: string; description: string; ogDescription: string }> = {
  en: {
    title: "Mohamed Rashed — Frontend Developer",
    description:
      "Frontend developer building multilingual, production-ready web apps with Next.js, React and TypeScript.",
    ogDescription: "Multilingual, production-ready web apps with Next.js, React and TypeScript.",
  },
  ar: {
    title: "محمد راشد — مطوّر واجهات أمامية",
    description: "مطوّر واجهات أمامية ببني تطبيقات ويب متعددة اللغات وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
    ogDescription: "تطبيقات ويب متعددة اللغات وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
  },
  ru: {
    title: "Мохамед Рашед — Frontend-разработчик",
    description:
      "Frontend-разработчик: многоязычные веб-приложения, готовые к продакшену, на Next.js, React и TypeScript.",
    ogDescription: "Многоязычные веб-приложения на Next.js, React и TypeScript, готовые к продакшену.",
  },
};

// Shown when the site link is shared (LinkedIn, WhatsApp): the home page itself, not one project.
const linkPreviewImage = {
  url: "/portfolio-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Mohamed Rashed, Frontend Developer: portfolio home page",
};

/** Page metadata for one language, with hreflang links that tie every language version together. */
export function buildPortfolioMetadata(locale: Locale): Metadata {
  const text = pageText[locale];
  return {
    title: text.title,
    description: text.description,
    alternates: {
      canonical: pagePaths[locale],
      languages: { en: pagePaths.en, ar: pagePaths.ar, ru: pagePaths.ru, "x-default": pagePaths.en },
    },
    openGraph: {
      title: text.title,
      description: text.ogDescription,
      images: [linkPreviewImage],
      type: "website",
      locale: openGraphLocales[locale],
    },
  };
}

export type { Locale } from "./domain/entities/locale";
export { PortfolioView } from "./presentation/components/portfolio-view";
