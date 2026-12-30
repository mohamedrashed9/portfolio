import type { Profile } from "../../domain/entities/profile";
import { profileContentEn, projectsContentEn } from "./portfolio-content-en";
import { translateProjects, translateSkills, type ProjectText, type SkillLabels } from "./translate-content";

/** Skill labels in Arabic; the tool names themselves stay in English. */
const skillLabels: SkillLabels = {
  groups: {
    Languages: "لغات البرمجة",
    Frameworks: "أطر العمل",
    Styling: "التصميم",
    "State and data": "الحالة والبيانات",
    Quality: "الجودة",
    Tooling: "الأدوات",
  },
  items: {
    "Responsive design": "تصميم متجاوب",
    "Right-to-left layouts": "واجهات من اليمين لليسار",
  },
};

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
      "الصفحة الرئيسية لـ Bisku Market بالإنجليزي على الكمبيوتر وبالعربي على الموبايل",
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
      "أكتر من 800 اختبار Playwright للواجهة على نسخة وهمية من Firebase في الذاكرة.",
    ],
    note: "الكود خاص. الصور ببيانات تجريبية وهمية.",
    screenshotAlts: [
      "Memories Map: خريطة أماكن شهر واحد قابلة للتحريك",
      "Memories Map: شات مباشر بالردود والتفاعلات",
      "Memories Map: ألبوم صور مشترك في الوضع الغامق",
      "Memories Map: شاشات الخريطة والشات وألبوم الصور جنب بعض",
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
    screenshotAlts: [
      "الجزء الأول من صفحة ميزان على الكمبيوتر",
      "صفحة ميزان بالعربي على الموبايل",
      "صفحة ميزان بالإنجليزي على الكمبيوتر وبالعربي على الموبايل",
    ],
    linkLabels: ["صور الشاشات"],
  },
};

// The portfolio has no API: the Arabic copy is static and reuses the English facts (links, images, email).
export const profileContentAr: Profile = {
  ...profileContentEn,
  name: "محمد راشد",
  role: "مطوّر واجهات أمامية",
  headline: "ببني تطبيقات ويب متعددة اللغات وجاهزة للإنتاج بـ Next.js و React و TypeScript.",
  intro:
    "بحوّل مواصفات المنتج والتصميمات لواجهات سريعة وسهلة الاستخدام بتشتغل بالعربي والإنجليزي والروسي، من أول شاشة لحد الدفع. ببني التطبيقات بـ Clean Architecture، وبراجع كل رد من الـ API، وبسلّم الشغل باختبارات و CI.",
  location: "شبين الكوم، مصر",
  availability: "متاح للعمل عن بُعد أو من المكتب",
  skills: translateSkills(profileContentEn.skills, skillLabels),
  experience: [
    {
      title: "مطوّر واجهات أمامية (فري لانس)",
      place: "Bisku · مصر",
      period: "2026 – حتى الآن",
      details: [
        "بنيت موقع Bisku Market للبقالة من الصفر بـ Next.js و React و TypeScript.",
        "حوّلت مواصفات المنتج والتصميمات لخصائص شغالة على REST API بتاع الشركة.",
        "سلّمت الشغل بـ pull requests فيها lint وفحص للأنواع واختبارات unit و end-to-end على GitHub Actions.",
      ],
    },
    {
      title: "مطوّر واجهات أمامية",
      place: "Trent · مصر",
      period: "2026",
      details: ["بنيت واجهات مستخدم بـ React و Next.js."],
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

export const projectsContentAr = translateProjects(projectsContentEn, projectTexts);
