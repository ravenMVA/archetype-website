// src/lib/data.ts
import type { Service, Course, TeamMember, FreeResource } from "./types";

export const services: Service[] = [
  {
    id: "online",
    title: "Онлайн-типирование",
    description:
      "Живая сессия видеозвонком. Эксперт определяет ваш тип в реальном времени — точно и надёжно.",
    price: "10 000 ₽",
    priceFrom: true,
    badge: "Популярное",
    features: [
      "Определение соционического типа",
      "Разбор функций и подтипа",
      "Ответы на вопросы",
      "Конфиденциальность гарантирована",
    ],
    href: "/tipirovanie",
  },
  {
    id: "career",
    title: "Типирование + Профориентация",
    description:
      "Полный разбор типа с фокусом на профессиональный путь. Узнайте, в каких сферах раскроетесь максимально.",
    price: "13 900 ₽",
    priceFrom: true,
    badge: "Лучший выбор",
    featured: true,
    features: [
      "Типирование онлайн",
      "Карьерный разбор по типу",
      "Стратегия профессионального пути",
      "Расширенная консультация",
      "Рекомендации по развитию",
    ],
    href: "/tipirovanie#proforientaciya",
  },
  {
    id: "questionnaire",
    title: "Типирование по анкете",
    description:
      "Заполните анкету — эксперт проведёт анализ и вернётся с результатом. Без видеозвонка.",
    price: "6 900 ₽",
    priceOld: "13 800 ₽",
    badge: "Без звонка",
    features: [
      "Соционика + психософия",
      "Срок: 7–9 рабочих дней",
      "Письменный отчёт",
      "Возможно для 2 человек",
    ],
    href: "/tipirovanie#anketa",
  },
  {
    id: "strategy",
    title: "Стратегия жизни",
    description:
      "Типирование + комплексная консультация по реализации вашего потенциала в жизни и работе.",
    price: "20 000 ₽",
    features: [
      "Соционический тип + ПЙ",
      "Консультация 45–60 мин онлайн",
      "Разбор стратегии жизни",
      "Запись консультации",
    ],
    href: "/tipirovanie#strategiya",
  },
  {
    id: "strategy-partner",
    title: "Стратегия + Идеальный партнёр",
    description:
      "Максимальный вариант: тип, стратегия жизни, подтип и анализ совместимости партнёров.",
    price: "25 000 ₽",
    features: [
      "Всё из «Стратегии жизни»",
      "Определение подтипа",
      "Типы совместимых партнёров",
      "Консультация 1,5–2 часа",
    ],
    href: "/tipirovanie#partner",
  },
  {
    id: "corporate",
    title: "Корпоративное типирование",
    description:
      "HR-оптимизация: сильные стороны, совместимость, мотивация и позиции сотрудников.",
    price: "20 000 ₽",
    features: [
      "1 сотрудник — полный разбор",
      "Задачи, лидерство, мотивация",
      "Интертипные отношения в команде",
      "Сопровождающая консультация",
    ],
    href: "/tipirovanie#korporativnoe",
  },
  {
    id: "children",
    title: "Типирование детей",
    description: "Для детей 8–13 лет. Помогает родителям понять ребёнка и выбрать подходящее развитие.",
    price: "7 000 ₽",
    features: [
      "Возраст 8–13 лет",
      "Соционический тип ребёнка",
      "Рекомендации для родителей",
    ],
    href: "/tipirovanie#deti",
  },
  {
    id: "consultation",
    title: "Онлайн-консультация",
    description: "Разовая консультация на любую тему: тип, отношения, карьера, развитие.",
    price: "10 000–15 000 ₽",
    features: [
      "1 час — 10 000 ₽",
      "1,5 часа — 15 000 ₽",
      "Любая тема",
    ],
    href: "/tipirovanie#konsultaciya",
  },
];

export const courses: Course[] = [
  {
    id: "socionics-2026",
    title: "Современная Соционика 2026",
    subtitle: "Масштабный онлайн-курс по теории и методике типирования",
    price: "35 000 ₽",
    priceNote: "до 31.12.2025",
    popular: true,
    colorClass: "course-blue",
    meta: [
      { label: "clock", value: "24+ часов" },
      { label: "seminars", value: "11 семинаров" },
      { label: "format", value: "Онлайн" },
    ],
    features: [
      "Подробный разбор модели типов и 4 функций",
      "Расширенная и 16-компонентная модель",
      "Алгоритм типирования личности",
      "Особенности каждой функции с примерами",
      "11 дополнительных семинаров в комплекте",
    ],
    href: "https://archetype-center.ru/kurs/",
  },
  {
    id: "will",
    title: "Развить волю и обрести себя",
    subtitle: "Курс по развитию силы воли и внутренней автономии",
    price: "12 000 ₽",
    colorClass: "course-purple",
    meta: [
      { label: "clock", value: "3,5 часа" },
      { label: "format", value: "+ книга" },
    ],
    features: [
      "Работа с притязаниями и достижениями",
      "Развитие внутренней автономности",
      "Постановка целей через тип личности",
      "Практические техники прокачки воли",
      "Электронная книга в подарок",
    ],
    href: "https://archetype-center.ru/volya2019/",
  },
  {
    id: "relations",
    title: "Отношения и соционические типы",
    subtitle: "Как строить отношения с людьми разных типов",
    price: "на сайте",
    colorClass: "course-teal",
    meta: [
      { label: "clock", value: "13 часов" },
      { label: "seminars", value: "6 семинаров" },
    ],
    features: [
      "Дружба и знакомства по типам",
      "Развитие романтических отношений",
      "Отношения с родственниками и коллегами",
      "Интертипные взаимодействия",
    ],
    href: "https://archetype-center.ru/s24/",
  },
];

export const team: TeamMember[] = [
  {
    id: "timur",
    name: "Тимур Процкий",
    initials: "ТП",
    role: "Руководитель центра",
    bio: "Психолог, магистр соционики. Занимается соционикой с 2006 года. Преподаёт психологию более 11 лет. Автор учебника «Современная соционика» и книги «Как развить волю».",
    stats: [
      { value: "8 000+", label: "консультаций" },
      { value: "20+", label: "лет в соционике" },
      { value: "200+", label: "курсов" },
    ],
    colorClass: "from-terracotta to-terracotta-dark",
  },
  {
    id: "katerina",
    name: "Катерина Попова",
    initials: "КП",
    role: "Эксперт-диагност",
    bio: "Бакалавр соционики, специалист по психологической диагностике. Соавтор курсов и диагностической методики центра. В соционике с 2012 года.",
    stats: [
      { value: "6 000+", label: "типирований" },
      { value: "13+", label: "лет в соционике" },
    ],
    colorClass: "from-brown-mid to-brown",
  },
];

export const freeResources: FreeResource[] = [
  {
    label: "YouTube — 70+ семинаров",
    href: "https://www.youtube.com/@socionics24/",
    emoji: "▶",
  },
  {
    label: "Telegram-канал",
    href: "https://t.me/socionics24",
    emoji: "✈",
  },
  {
    label: "Таблица типов PDF",
    href: "https://archetype-center.ru/SocTypes.pdf",
    emoji: "📄",
  },
  {
    label: "Boosty",
    href: "https://boosty.to/timur",
    emoji: "🚀",
  },
];

export const socials = [
  { label: "YouTube", href: "https://www.youtube.com/@socionics24/", icon: "youtube" },
  { label: "Telegram", href: "https://t.me/socionics24", icon: "telegram" },
  { label: "ВКонтакте", href: "https://vk.com/protskiy", icon: "vk" },
];

export const contact = {
  email: "info@archetype-center.ru",
  telegram: "@socionics24",
  telegramHref: "https://t.me/socionics24",
  vk: "vk.com/protskiy",
  vkHref: "https://vk.com/protskiy",
};
