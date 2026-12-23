import type { Locale } from "../../domain/entities/locale";

export interface NavItem {
  label: string;
  href: string;
}

/** One language version of the page, named in its own language so every visitor can find theirs. */
export interface LanguageOption {
  locale: Locale;
  name: string;
  code: string;
  href: string;
}

export const languageOptions: LanguageOption[] = [
  { locale: "en", name: "English", code: "EN", href: "/" },
  { locale: "ar", name: "العربية", code: "AR", href: "/ar" },
  { locale: "ru", name: "Русский", code: "RU", href: "/ru" },
];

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
  hero: { seeWork: string; emailMe: string; github: string; linkedin: string; facts: HeroFact[] };
  work: { eyebrow: string; title: string; stackLabel: string };
  skills: { eyebrow: string; title: string };
  experience: { eyebrow: string; title: string; experience: string; education: string; languages: string };
  contact: { eyebrow: string; title: string; github: string; linkedin: string; builtWith: string };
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
  hero: {
    seeWork: "See my work",
    emailMe: "Email me",
    github: "GitHub",
    linkedin: "LinkedIn",
    facts: [
      { value: "EN/AR/RU", label: "Interfaces in three languages, right-to-left included" },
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
    linkedin: "LinkedIn",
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
  hero: {
    seeWork: "شوف أعمالي",
    emailMe: "ابعتلي إيميل",
    github: "GitHub",
    linkedin: "LinkedIn",
    facts: [
      { value: "EN/AR/RU", label: "واجهات بتلات لغات، منها اليمين لليسار" },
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
    linkedin: "LinkedIn",
    builtWith: "معمول بـ Next.js و Tailwind CSS",
  },
};

const russian: UiCopy = {
  nav: [
    { label: "Проекты", href: "#work" },
    { label: "Навыки", href: "#skills" },
    { label: "Опыт", href: "#experience" },
    { label: "Контакты", href: "#contact" },
  ],
  navLabel: "Разделы",
  menuLabel: "Меню",
  openMenu: "Открыть меню",
  closeMenu: "Закрыть меню",
  downloadCv: "Скачать резюме",
  hero: {
    seeWork: "Мои проекты",
    emailMe: "Написать на почту",
    github: "GitHub",
    linkedin: "LinkedIn",
    facts: [
      { value: "EN/AR/RU", label: "Интерфейсы на трёх языках, включая справа налево" },
      { value: "200+", label: "UI-тестов Playwright в одном приложении" },
      { value: "13", label: "Модулей в одном рабочем приложении" },
      { value: "PWA", label: "Работает офлайн, выпущено под Android" },
    ],
  },
  work: { eyebrow: "01 · Избранные проекты", title: "Реальные продукты на двух языках.", stackLabel: "Стек" },
  skills: { eyebrow: "02 · Навыки", title: "Инструменты, на которых всё построено." },
  experience: {
    eyebrow: "03 · Опыт",
    title: "Где я работал.",
    experience: "Опыт работы",
    education: "Образование",
    languages: "Языки",
  },
  contact: {
    eyebrow: "04 · Контакты",
    title: "Ищете frontend-разработчика? Давайте обсудим.",
    github: "GitHub",
    linkedin: "LinkedIn",
    builtWith: "Сделано на Next.js и Tailwind CSS",
  },
};

const copies: Record<Locale, UiCopy> = { en: english, ar: arabic, ru: russian };

/** Returns the page's fixed labels in the given language. */
export function getUiCopy(locale: Locale): UiCopy {
  return copies[locale];
}
