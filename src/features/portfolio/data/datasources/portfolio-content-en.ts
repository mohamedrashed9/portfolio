import type { Profile } from "../../domain/entities/profile";
import type { Project } from "../../domain/entities/project";

// The portfolio has no API: its content is static and ships with the build.
export const profileContentEn: Profile = {
  name: "Mohamed Rashed",
  role: "Frontend Developer",
  headline: "I build multilingual, production-ready web apps with Next.js, React and TypeScript.",
  intro:
    "I turn product specs and mockups into fast, accessible interfaces that work in English, Arabic and Russian, from the first screen to checkout. I structure apps in Clean Architecture, validate every API response, and ship through tests and CI.",
  location: "Shebeen El-Kom, Egypt",
  availability: "Open to remote and on-site roles",
  email: "mohamed.rashed.dev@gmail.com",
  githubUrl: "https://github.com/mohamedrashed9",
  linkedinUrl: "https://www.linkedin.com/in/mohamed-rashed-dev",
  photo: { src: "/mohamed-rashed-portrait.jpg", width: 360, height: 360 },
  cvUrl: "/Mohamed-Rashed-CV.pdf",
  skills: [
    { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS"] },
    {
      label: "Frameworks",
      items: ["Next.js (App Router, Server Components, Server Actions)", "React"],
    },
    { label: "Styling", items: ["Tailwind CSS", "Responsive design", "Right-to-left layouts"] },
    {
      label: "State and data",
      items: ["TanStack Query", "Zustand", "Zod", "REST APIs", "next-intl", "Firebase"],
    },
    { label: "Quality", items: ["Clean Architecture", "SOLID", "Vitest", "Playwright"] },
    {
      label: "Tooling",
      items: ["Git", "GitHub Actions", "pnpm", "SEO", "PWA", "Capacitor", "Leaflet"],
    },
  ],
  experience: [
    {
      title: "Frontend Developer (Freelance)",
      place: "Bisku · Egypt",
      period: "2026 – Present",
      details: [
        "Built the Bisku Market grocery website from scratch with Next.js, React and TypeScript.",
        "Turned the product spec and mockups into features against the company's REST API.",
        "Shipped through pull requests with lint, type checks, unit and end-to-end tests in GitHub Actions.",
      ],
    },
    {
      title: "Frontend Developer",
      place: "Trent · Egypt",
      period: "2026",
      details: ["Built user interfaces with React and Next.js."],
    },
  ],
  education: [
    {
      title: "Bachelor's in Information Systems and Technologies",
      place: "Don State Technical University · Rostov-on-Don, Russia",
      period: "Graduated 2024",
      details: [],
    },
  ],
  languages: ["Arabic (native)", "English (intermediate)", "Russian (intermediate)"],
};

export const projectsContentEn: Project[] = [
  {
    slug: "bisku-market",
    name: "Bisku Market",
    tagline: "Bilingual grocery delivery website",
    context: "Client project · 2026",
    summary:
      "A full grocery storefront in English and Arabic: browsing, search, cart, checkout, order tracking and push notifications, built against a live REST API.",
    highlights: [
      "Full right-to-left support and responsive layouts from mobile to desktop.",
      "Complete shopping flow: categories, search, favorites, cart, checkout and order tracking.",
      "Saved addresses with a Leaflet map picker, and HTTP-only cookie sessions for sign-in.",
      "Clean Architecture with 13 feature slices; every API response validated with Zod.",
      "Localized SEO (hreflang, sitemap, Open Graph) and Vitest + Playwright tests in CI.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "next-intl", "TanStack Query", "Zustand", "Zod", "Playwright"],
    screenshots: [
      {
        src: "/projects/bisku-home.jpg",
        alt: "Bisku Market home page on desktop with category tiles and promo banners",
        width: 1440,
        height: 900,
        kind: "desktop",
      },
      {
        src: "/projects/bisku-mobile-ar.jpg",
        alt: "Bisku Market home page in Arabic on a phone",
        width: 780,
        height: 1688,
        kind: "mobile",
      },
      {
        src: "/projects/bisku-cover.jpg",
        alt: "Bisku Market home page on desktop in English, with the Arabic version on a phone",
        width: 1962,
        height: 1326,
        kind: "cover",
      },
    ],
    links: [{ label: "Screenshots", href: "https://github.com/mohamedrashed9/bisku-market-showcase" }],
    note: "Source code is client-owned.",
  },
  {
    slug: "memories-map",
    name: "Memories Map",
    tagline: "Invite-only PWA with live chat",
    context: "Personal project",
    summary:
      "An Arabic-first app for a small private group: a map of places and plans, a timeline with a countdown, a shared photo album and real-time chat. It works offline and ships to Android.",
    highlights: [
      "Live chat with replies, reactions, voice notes, photo sending, seen ticks and online status.",
      "Firestore live listeners with an offline cache; access enforced by security rules.",
      "Installable PWA with Web Push, wrapped for Android with Capacitor and FCM.",
      "800+ Playwright UI tests against an in-memory stand-in for Firebase.",
    ],
    stack: ["JavaScript (ES modules)", "Firebase Auth", "Firestore", "PWA", "Web Push", "Capacitor", "Playwright"],
    screenshots: [
      {
        src: "/projects/memories-home-light.png",
        alt: "Memories Map: a pannable map of places for one month",
        width: 1082,
        height: 2202,
        kind: "mobile",
      },
      {
        src: "/projects/memories-chat-light-v2.png",
        alt: "Memories Map: live chat with replies and reactions",
        width: 1082,
        height: 2202,
        kind: "mobile",
      },
      {
        src: "/projects/memories-album-dark-v2.png",
        alt: "Memories Map: shared photo album in the dark theme",
        width: 1082,
        height: 2202,
        kind: "mobile",
      },
      {
        src: "/projects/memories-cover-v3.jpg",
        alt: "Memories Map: the map, chat and photo album screens side by side",
        width: 2400,
        height: 1650,
        kind: "cover",
      },
    ],
    links: [{ label: "Screenshots", href: "https://github.com/mohamedrashed9/Memories-map" }],
    note: "Source code is private. Screenshots use made-up demo data.",
  },
  {
    slug: "mizan",
    name: "Mizan",
    tagline: "Landing page for a gold-shop accounting app",
    context: "Product landing page",
    summary:
      "A bilingual Arabic and English landing page that explains an accounting app for gold shops, tuned for search and for small phones.",
    highlights: [
      "Full right-to-left support, responsive from 360px wide to desktop.",
      "SEO with hreflang links, a sitemap and Open Graph images.",
      "Unit and Playwright tests, deployed on Vercel.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "next-intl", "Vercel"],
    screenshots: [
      {
        src: "/projects/mizan-hero-v2.png",
        alt: "Mizan landing page hero on desktop",
        width: 2880,
        height: 1782,
        kind: "desktop",
      },
      {
        src: "/projects/mizan-mobile-ar-v2.png",
        alt: "Mizan landing page in Arabic on a phone",
        width: 780,
        height: 1688,
        kind: "mobile",
      },
      {
        src: "/projects/mizan-cover.jpg",
        alt: "Mizan landing page on desktop in English, with the Arabic version on a phone",
        width: 1962,
        height: 1314,
        kind: "cover",
      },
    ],
    links: [{ label: "Screenshots", href: "https://github.com/mohamedrashed9/Mizan-website-showcase" }],
    note: "Source code is private.",
  },
];
