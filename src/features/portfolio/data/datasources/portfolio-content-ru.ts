import type { Profile } from "../../domain/entities/profile";
import { profileContentEn, projectsContentEn } from "./portfolio-content-en";
import { translateProjects, translateSkills, type ProjectText, type SkillLabels } from "./translate-content";

/** Skill labels in Russian; the tool names themselves stay in English. */
const skillLabels: SkillLabels = {
  groups: {
    Languages: "Языки",
    Frameworks: "Фреймворки",
    Styling: "Вёрстка",
    "State and data": "Состояние и данные",
    Quality: "Качество",
    Tooling: "Инструменты",
  },
  items: {
    "Responsive design": "Адаптивная вёрстка",
    "Right-to-left layouts": "Интерфейсы справа налево (RTL)",
  },
};

const projectTexts: Record<string, ProjectText> = {
  "bisku-market": {
    tagline: "Двуязычный сайт доставки продуктов",
    context: "Клиентский проект · 2026",
    summary:
      "Полноценный продуктовый магазин на английском и арабском: каталог, поиск, корзина, оформление заказа, отслеживание и push-уведомления, на реальном REST API.",
    highlights: [
      "Полная поддержка письма справа налево и адаптивная вёрстка от телефона до десктопа.",
      "Весь путь покупки: категории, поиск, избранное, корзина, оформление и отслеживание заказа.",
      "Сохранённые адреса с выбором точки на карте Leaflet и вход через HTTP-only cookie.",
      "Clean Architecture из 13 модулей; каждый ответ API проверяется через Zod.",
      "Локализованное SEO (hreflang, sitemap, Open Graph) и тесты Vitest + Playwright в CI.",
    ],
    note: "Исходный код принадлежит клиенту.",
    screenshotAlts: [
      "Главная страница Bisku Market на десктопе с категориями и промо-баннерами",
      "Главная страница Bisku Market на арабском на телефоне",
      "Главная страница Bisku Market: английская версия на десктопе и арабская на телефоне",
    ],
    linkLabels: ["Скриншоты"],
  },
  "memories-map": {
    tagline: "PWA по приглашениям с чатом в реальном времени",
    context: "Личный проект",
    summary:
      "Приложение на арабском для небольшой закрытой группы: карта мест и планов, лента событий с обратным отсчётом, общий фотоальбом и чат в реальном времени. Работает офлайн и выпущено под Android.",
    highlights: [
      "Чат с ответами, реакциями, голосовыми сообщениями, отправкой фото, отметками о прочтении и статусом «в сети».",
      "Живые обновления Firestore с офлайн-кэшем; доступ защищён security rules.",
      "Устанавливаемое PWA с Web Push, обёрнутое для Android через Capacitor и FCM.",
      "Более 800 UI-тестов Playwright на заглушке Firebase в памяти.",
    ],
    note: "Исходный код закрыт. На скриншотах вымышленные демо-данные.",
    screenshotAlts: [
      "Memories Map: карта мест за один месяц",
      "Memories Map: чат с ответами и реакциями",
      "Memories Map: общий фотоальбом в тёмной теме",
      "Memories Map: экраны карты, чата и фотоальбома рядом",
    ],
    linkLabels: ["Скриншоты"],
  },
  mizan: {
    tagline: "Лендинг приложения для учёта в ювелирных магазинах",
    context: "Лендинг продукта",
    summary:
      "Двуязычный лендинг на арабском и английском о приложении для учёта в магазинах золота, оптимизированный для поиска и маленьких экранов.",
    highlights: [
      "Полная поддержка письма справа налево, адаптивность от 360px до десктопа.",
      "SEO: ссылки hreflang, sitemap и изображения Open Graph.",
      "Unit- и Playwright-тесты, деплой на Vercel.",
    ],
    note: "Исходный код закрыт.",
    screenshotAlts: [
      "Первый экран лендинга Mizan на десктопе",
      "Лендинг Mizan на арабском на телефоне",
      "Лендинг Mizan: английская версия на десктопе и арабская на телефоне",
    ],
    linkLabels: ["Скриншоты"],
  },
};

// The portfolio has no API: the Russian copy is static and reuses the English facts (links, images, email).
export const profileContentRu: Profile = {
  ...profileContentEn,
  name: "Мохамед Рашед",
  role: "Frontend-разработчик",
  headline: "Создаю многоязычные веб-приложения, готовые к продакшену, на Next.js, React и TypeScript.",
  intro:
    "Превращаю ТЗ и макеты в быстрые и доступные интерфейсы на английском, арабском и русском — от первого экрана до оформления заказа. Строю приложения по Clean Architecture, проверяю каждый ответ API и выпускаю код через тесты и CI.",
  location: "Шибин-эль-Ком, Египет",
  availability: "Открыт к удалённой работе и работе в офисе",
  skills: translateSkills(profileContentEn.skills, skillLabels),
  experience: [
    {
      title: "Frontend-разработчик (фриланс)",
      place: "Bisku · Египет",
      period: "2026 – настоящее время",
      details: [
        "С нуля разработал продуктовый сайт Bisku Market на Next.js, React и TypeScript.",
        "Реализовывал функциональность по ТЗ и макетам на REST API компании.",
        "Выпускал код через pull request’ы с линтингом, проверкой типов, unit- и end-to-end-тестами в GitHub Actions.",
      ],
    },
    {
      title: "Frontend-разработчик",
      place: "Trent · Египет",
      period: "2026",
      details: ["Разрабатывал пользовательские интерфейсы на React и Next.js."],
    },
  ],
  education: [
    {
      title: "Бакалавр, информационные системы и технологии",
      place: "Донской государственный технический университет · Ростов-на-Дону, Россия",
      period: "Выпуск 2024",
      details: [],
    },
  ],
  languages: ["Арабский (родной)", "Английский (средний)", "Русский (средний)"],
};

export const projectsContentRu = translateProjects(projectsContentEn, projectTexts);
