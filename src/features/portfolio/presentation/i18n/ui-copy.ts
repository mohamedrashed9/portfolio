import type { Locale } from "../../domain/entities/locale";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroFact {
  value: string;
  label: string;
}

/** Every fixed label on the page (headings, buttons, menu), so each section renders in either language. */
export interface UiCopy {
  nav: NavItem[];
  navLabel: string;
  menuLabel: string;
  openMenu: string;
  closeMenu: string;
  downloadCv: string;
  languageSwitch: { label: string; href: string; locale: Locale };
  hero: { seeWork: string; emailMe: string; github: string; facts: HeroFact[] };
  work: { eyebrow: string; title: string; stackLabel: string };
  skills: { eyebrow: string; title: string };
  experience: { eyebrow: string; title: string; experience: string; education: string; languages: string };
  contact: { eyebrow: string; title: string; github: string; builtWith: string };
}

const english: UiCopy = {
  nav: [
    { label: "Work", href: "#work" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  navLabel: "Sections",
  menuLabel: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  downloadCv: "Download CV",
  languageSwitch: { label: "العربية", href: "/ar", locale: "ar" },
  hero: {
    seeWork: "See my work",
    emailMe: "Email me",
    github: "GitHub",
    facts: [
      { value: "EN + AR", label: "Bilingual, right-to-left interfaces" },
      { value: "200+", label: "Playwright UI tests on one app" },
      { value: "13", label: "Feature slices in one production app" },
      { value: "PWA", label: "Offline-ready, shipped to Android" },
    ],
  },
  work: { eyebrow: "01 · Selected work", title: "Real products, shipped in two languages.", stackLabel: "Tech stack" },
  skills: { eyebrow: "02 · Skills", title: "The toolkit behind the work." },
  experience: {
    eyebrow: "03 · Experience",
    title: "Where I've been building.",
    experience: "Experience",
    education: "Education",
    languages: "Languages",
  },
  contact: {
    eyebrow: "04 · Contact",
    title: "Have a frontend role in mind? Let's talk.",
    github: "GitHub",
    builtWith: "Built with Next.js and Tailwind CSS",
  },
};

const arabic: UiCopy = {
  nav: [
    { label: "الأعمال", href: "#work" },
    { label: "المهارات", href: "#skills" },
    { label: "الخبرة", href: "#experience" },
    { label: "التواصل", href: "#contact" },
  ],
  navLabel: "الأقسام",
  menuLabel: "القائمة",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  downloadCv: "تحميل الـ CV",
  languageSwitch: { label: "English", href: "/", locale: "en" },
  hero: {
    seeWork: "شوف أعمالي",
    emailMe: "ابعتلي إيميل",
    github: "GitHub",
    facts: [
      { value: "EN + AR", label: "واجهات بلغتين ومن اليمين لليسار" },
      { value: "+200", label: "اختبار Playwright لواجهة تطبيق واحد" },
      { value: "13", label: "جزء مستقل في تطبيق واحد شغال" },
      { value: "PWA", label: "بيشتغل من غير إنترنت ومتاح على أندرويد" },
    ],
  },
  work: { eyebrow: "01 · أعمال مختارة", title: "منتجات حقيقية، شغالة بلغتين.", stackLabel: "التقنيات" },
  skills: { eyebrow: "02 · المهارات", title: "الأدوات اللي ورا الشغل." },
  experience: {
    eyebrow: "03 · الخبرة",
    title: "اشتغلت فين.",
    experience: "الخبرة",
    education: "التعليم",
    languages: "اللغات",
  },
  contact: {
    eyebrow: "04 · التواصل",
    title: "عندك وظيفة Frontend؟ يلا نتكلم.",
    github: "GitHub",
    builtWith: "معمول بـ Next.js و Tailwind CSS",
  },
};

const copies: Record<Locale, UiCopy> = { en: english, ar: arabic };

/** Returns the page's fixed labels in the given language. */
export function getUiCopy(locale: Locale): UiCopy {
  return copies[locale];
}
