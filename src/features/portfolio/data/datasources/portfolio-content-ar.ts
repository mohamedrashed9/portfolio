import type { Profile, SkillGroup } from "../../domain/entities/profile";
import type { Project } from "../../domain/entities/project";
import { profileContentEn, projectsContentEn } from "./portfolio-content-en";

type ProjectText = Pick<Project, "tagline" | "context" | "summary" | "highlights" | "note"> & {
  screenshotAlts: string[];
  linkLabels: string[];
};

/** Labels of the skill groups in Arabic; the tool names themselves stay in English. */
const skillGroupLabels: Record<string, string> = {
  Languages: "لغات البرمجة",
  Frameworks: "أطر العمل",
  Styling: "التصميم",
  "State and data": "الحالة والبيانات",
  Quality: "الجودة",
  Tooling: "الأدوات",
};

/** Skill items that are words rather than tool names, so they read naturally in Arabic. */
const skillItemLabels: Record<string, string> = {
  "Responsive design": "تصميم متجاوب",
  "Right-to-left layouts": "واجهات من اليمين لليسار",
};

/** Translates the English skill groups, keeping every group and tool in the same order. */
function translateSkills(skills: SkillGroup[]): SkillGroup[] {
  return skills.map((group) => ({
    label: skillGroupLabels[group.label] ?? group.label,
    items: group.items.map((item) => skillItemLabels[item] ?? item),
  }));
}

/** Builds the Arabic copy of a project from its English one, so slugs, links and images never drift apart. */
function translateProject(project: Project, text: ProjectText): Project {
  return {
    ...project,
    tagline: text.tagline,
    context: text.context,
    summary: text.summary,
    highlights: text.highlights,
    note: text.note,
    screenshots: project.screenshots.map((shot, index) => ({ ...shot, alt: text.screenshotAlts[index] ?? shot.alt })),
    links: project.links.map((link, index) => ({ ...link, label: text.linkLabels[index] ?? link.label })),
  };
}

const projectTexts: Record<string, ProjectText> = {
  "bisku-market": {
    tagline: "موقع توصيل بقالة بلغتين",
    context: "مشروع لعميل · 2026",
    summary:
      "متجر بقالة كامل بالعربي والإنجليزي: تصفح وبحث وسلة ودفع وتتبع للطلبات وإشعارات، مبني على REST API حقيقي.",
    highlights: [
      "دعم كامل للكتابة من اليمين لليسار، وتصميم متجاوب من الموبايل للكمبيوتر.",
      "رحلة شراء كاملة: الأقسام والبحث والمفضلة والسلة والدفع وتتبع الطلب.",
      "عناوين محفوظة باختيار المكان من خريطة Leaflet، وتسجيل دخول بكوكيز HTTP-only.",
      "Clean Architecture بـ 13 جزء مستقل، وكل رد من الـ API بيتراجع بـ Zod.",
      "SEO بلغتين (hreflang و sitemap و Open Graph)، واختبارات Vitest و Playwright في CI.",
    ],
    note: "الكود ملك العميل.",
    screenshotAlts: [
      "الصفحة الرئيسية لـ Bisku Market على الكمبيوتر بأقسام وعروض",
      "الصفحة الرئيسية لـ Bisku Market بالعربي على الموبايل",
    ],
    linkLabels: ["صور الشاشات"],
  },
  "memories-map": {
    tagline: "تطبيق PWA بالدعوة فقط مع شات مباشر",
    context: "مشروع شخصي",
    summary:
      "تطبيق عربي أولًا لمجموعة صغيرة: خريطة للأماكن والخطط، وخط زمني بعدّاد تنازلي، وألبوم صور مشترك، وشات لحظي. بيشتغل من غير إنترنت ومتاح على أندرويد.",
    highlights: [
      "شات مباشر بالردود والتفاعلات والرسائل الصوتية وإرسال الصور وعلامات القراءة وحالة الاتصال.",
      "تحديثات لحظية من Firestore مع تخزين بدون إنترنت، والصلاحيات محمية بـ security rules.",
      "PWA قابل للتثبيت بإشعارات Web Push، ومتغلف لأندرويد بـ Capacitor و FCM.",
      "أكتر من 200 اختبار Playwright للواجهة على نسخة وهمية من Firebase في الذاكرة.",
    ],
    note: "الكود خاص. الصور ببيانات تجريبية وهمية.",
    screenshotAlts: [
      "Memories Map: خريطة أماكن شهر واحد قابلة للتحريك",
      "Memories Map: شات مباشر بالردود والتفاعلات",
      "Memories Map: خط زمني بعدّاد تنازلي في الوضع الغامق",
    ],
    linkLabels: ["صور الشاشات"],
  },
  mizan: {
    tagline: "صفحة تعريفية لتطبيق محاسبة محلات الذهب",
    context: "صفحة تعريفية لمنتج",
    summary:
      "صفحة تعريفية بالعربي والإنجليزي بتشرح تطبيق محاسبة لمحلات الذهب، ومظبوطة لمحركات البحث وللموبايلات الصغيرة.",
    highlights: [
      "دعم كامل للكتابة من اليمين لليسار، ومتجاوبة من عرض 360px للكمبيوتر.",
      "SEO بروابط hreflang و sitemap وصور Open Graph.",
      "اختبارات Unit و Playwright، ومنشورة على Vercel.",
    ],
    note: "الكود خاص.",
    screenshotAlts: ["الجزء الأول من صفحة ميزان على الكمبيوتر", "صفحة ميزان بالعربي على الموبايل"],
    linkLabels: ["صور الشاشات"],
  },
};

// The portfolio has no API: the Arabic copy is static and reuses the English facts (links, images, email).
export const profileContentAr: Profile = {
  ...profileContentEn,
  name: "محمد راشد",
  role: "مطوّر واجهات أمامية",
  headline: "ببني تطبيقات ويب بلغتين وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
  intro:
    "بحوّل مواصفات المنتج والتصميمات لواجهات سريعة وسهلة الاستخدام بتشتغل بالعربي والإنجليزي، من أول شاشة لحد الدفع. ببني التطبيقات بـ Clean Architecture، وبراجع كل رد من الـ API، وبسلّم الشغل باختبارات و CI.",
  location: "شبين الكوم، مصر",
  availability: "متاح للعمل عن بُعد أو من المكتب",
  skills: translateSkills(profileContentEn.skills),
  experience: [
    {
      title: "مطوّر واجهات أمامية (بعقد)",
      place: "Bisku · مصر",
      period: "2026 – حتى الآن",
      details: [
        "بنيت موقع Bisku Market للبقالة من الصفر بـ Next.js و React و TypeScript.",
        "حوّلت مواصفات المنتج والتصميمات لخصائص شغالة على REST API بتاع الشركة.",
        "سلّمت الشغل بـ pull requests فيها lint وفحص للأنواع واختبارات unit و end-to-end على GitHub Actions.",
      ],
    },
  ],
  education: [
    {
      title: "بكالوريوس نظم وتكنولوجيا المعلومات",
      place: "جامعة الدون التقنية الحكومية · روستوف على الدون، روسيا",
      period: "تخرجت 2024",
      details: [],
    },
  ],
  languages: ["العربية (اللغة الأم)", "الإنجليزية (متوسط)", "الروسية (متوسط)"],
};

export const projectsContentAr: Project[] = projectsContentEn.map((project) => {
  const text = projectTexts[project.slug];
  return text ? translateProject(project, text) : project;
});
