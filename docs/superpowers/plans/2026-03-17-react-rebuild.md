# Центр «Архетип» — React Rebuild Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild archetype-center.ru as a Next.js 15 + Tailwind v4 + Sanity CMS site with Warm & Human design, fully replacing the old static HTML/CSS/JS site.

**Architecture:** Next.js App Router with SSG for all pages; Sanity hosted CMS for articles with ISR via webhook; all prices/services/team content in `lib/data.ts`; contact form via Resend; deploy on Vercel.

**Tech Stack:** Next.js 15, Tailwind CSS v4, TypeScript, Sanity, Resend, Vercel, Playfair Display + Inter (Google Fonts)

**Spec:** `docs/superpowers/specs/2026-03-17-react-rebuild-design.md`

---

## Phase 1: Foundation

### Task 1: Scaffold Next.js 15 and set up Tailwind v4

**Files:**
- Remove: `index.html`, `css/style.css`, `js/main.js`
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `src/app/globals.css`, `src/app/layout.tsx`

- [ ] **Step 1: Archive old static files**
```bash
mkdir -p archive
mv index.html css js archive/
git add archive/ && git add -u
git commit -m "chore: archive old static site files"
```

- [ ] **Step 2: Scaffold Next.js 15 (skip built-in Tailwind — we install v4 manually)**
```bash
npx create-next-app@latest . \
  --typescript \
  --no-tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*" \
  --yes
```
Expected: Next.js project files created at root.

- [ ] **Step 3: Install Tailwind CSS v4**
```bash
npm install tailwindcss@4 @tailwindcss/postcss
```

- [ ] **Step 4: Replace postcss.config.mjs**
```js
// postcss.config.mjs
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

- [ ] **Step 5: Remove any tailwind.config.ts if it was created**
```bash
rm -f tailwind.config.ts tailwind.config.js
```

- [ ] **Step 6: Write globals.css with Tailwind v4 @theme**
```css
/* src/app/globals.css */
@import "tailwindcss";

@theme {
  /* Palette */
  --color-cream: #FDFAF6;
  --color-warm-white: #F5F0E8;
  --color-beige: #E8DDD0;
  --color-terracotta: #C4714A;
  --color-terracotta-dark: #A85A35;
  --color-brown: #2D1B0E;
  --color-brown-mid: #6B4423;
  --color-brown-light: #9C6B4A;

  /* Fonts */
  --font-serif: var(--font-playfair), Georgia, serif;
  --font-sans: var(--font-inter), system-ui, -apple-system, sans-serif;

  /* Radii */
  --radius-card: 1.5rem;
  --radius-btn: 0.75rem;
}

body {
  background-color: var(--color-cream);
  color: var(--color-brown);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3 {
  font-family: var(--font-serif);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
}
```

- [ ] **Step 7: Set up root layout with Google Fonts**
```tsx
// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Центр «Архетип» — Современная Соционика",
    template: "%s | Центр «Архетип»",
  },
  description:
    "Профессиональное типирование по современной соционике, карьерное консультирование и онлайн-курсы.",
  metadataBase: new URL("https://archetype-center.ru"),
  openGraph: {
    siteName: "Центр «Архетип»",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Run dev server to verify setup**
```bash
npm run dev
```
Expected: Server starts on http://localhost:3000, no Tailwind errors.

- [ ] **Step 9: Commit**
```bash
git add -A
git commit -m "feat: scaffold Next.js 15 + Tailwind v4 foundation"
```

---

### Task 2: TypeScript types and static data

**Files:**
- Create: `src/lib/types.ts`
- Create: `src/lib/data.ts`
- Create: `src/lib/legal.ts`

- [ ] **Step 1: Write types**
```ts
// src/lib/types.ts
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  priceFrom?: boolean;
  priceOld?: string;
  badge?: string;
  features: string[];
  href: string;
  featured?: boolean;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceNote?: string;
  features: string[];
  meta: { label: string; value: string }[];
  href: string;
  popular?: boolean;
  colorClass: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  stats: { value: string; label: string }[];
  colorClass: string;
}

export interface FreeResource {
  label: string;
  href: string;
  emoji: string;
}
```

- [ ] **Step 2: Write lib/data.ts with all scraped content**
```ts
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
```

- [ ] **Step 3: Write legal.ts with full texts**
```ts
// src/lib/legal.ts
export const privacyPolicy = `
Политика конфиденциальности

ИП Процкий Тимур Сергеевич (ИНН 390514824146, ОГРН 317392600013267)

Настоящая Политика конфиденциальности описывает, как Центр «Архетип»
обрабатывает персональные данные пользователей сайта archetype-center.ru.

1. Собираемые данные
Мы собираем только те данные, которые вы предоставляете добровольно:
имя, адрес электронной почты, Telegram при заполнении формы обратной связи.

2. Использование данных
Данные используются исключительно для ответа на ваш запрос и не
передаются третьим лицам.

3. Видеозаписи
Видеозаписи, присланные для типирования, строго конфиденциальны
и не публикуются без вашего письменного разрешения.

4. Контакт
По вопросам обработки данных: info@archetype-center.ru
`;

export const publicOffer = `
Договор-оферта на оказание информационно-консультационных услуг

ИП Процкий Тимур Сергеевич (ИНН 390514824146, ОГРН 317392600013267)
Банк: АО «ТИНЬКОФФ БАНК», р/с 40802810500000116947, к/с 30101810145250000974, БИК 044525974

Настоящий договор является публичной офертой и регулирует условия
оказания информационно-консультационных услуг в области соционики
и психологического консультирования.

Оплата услуг означает полное принятие условий настоящего договора.

По всем вопросам: info@archetype-center.ru
`;
```

- [ ] **Step 4: Commit**
```bash
git add src/lib/
git commit -m "feat: add types, static data and legal content"
```

---

## Phase 2: Shared Components

### Task 3: Base UI components

**Files:**
- Create: `src/components/shared/Button.tsx`
- Create: `src/components/shared/SectionLabel.tsx`
- Create: `src/components/shared/PageHero.tsx`

- [ ] **Step 1: Write Button component**
```tsx
// src/components/shared/Button.tsx
import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-terracotta hover:bg-terracotta-dark text-white shadow-[0_4px_20px_rgba(196,113,74,0.3)] hover:shadow-[0_8px_32px_rgba(196,113,74,0.45)]",
  outline:
    "bg-transparent border border-beige hover:bg-warm-white text-brown",
  ghost:
    "bg-[rgba(196,113,74,0.1)] text-terracotta border border-[rgba(196,113,74,0.25)] hover:bg-[rgba(196,113,74,0.18)]",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-[var(--radius-btn)]",
  md: "px-6 py-3 text-[0.95rem] rounded-[var(--radius-btn)]",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  external,
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-semibold transition-all duration-300 cursor-pointer leading-none hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none";
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Write SectionLabel component**
```tsx
// src/components/shared/SectionLabel.tsx
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(196,113,74,0.1)] border border-[rgba(196,113,74,0.2)] text-terracotta text-xs font-semibold uppercase tracking-[0.1em] mb-5">
      {children}
    </div>
  );
}
```

- [ ] **Step 3: Write PageHero component**
```tsx
// src/components/shared/PageHero.tsx
import { SectionLabel } from "./SectionLabel";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 bg-warm-white border-b border-beige">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="text-4xl md:text-5xl font-bold text-brown mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-brown-mid max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Commit**
```bash
git add src/components/shared/
git commit -m "feat: add Button, SectionLabel, PageHero shared components"
```

---

### Task 4: Header and Footer

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/MobileMenu.tsx`
- Create: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Write Header**
```tsx
// src/components/layout/Header.tsx
"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MobileMenu } from "./MobileMenu";
import { Button } from "@/components/shared/Button";

const navItems = [
  {
    label: "Типирование",
    href: "/tipirovanie",
    children: [
      { label: "Все услуги", href: "/tipirovanie" },
      { label: "Профориентация", href: "/tipirovanie#proforientaciya" },
      { label: "Стратегия жизни", href: "/tipirovanie#strategiya" },
      { label: "Для бизнеса", href: "/tipirovanie#korporativnoe" },
    ],
  },
  {
    label: "Курсы",
    href: "/kursy",
    children: [
      { label: "Все курсы", href: "/kursy" },
      { label: "Современная Соционика 2026", href: "/kursy#socionics" },
      { label: "Развитие воли", href: "/kursy#will" },
    ],
  },
  { label: "Статьи", href: "/stati" },
  { label: "О нас", href: "/o-nas" },
  { label: "English", href: "/en" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-xl border-b border-beige shadow-sm"
            : ""
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-terracotta flex items-center justify-center text-white font-bold text-lg">
              А
            </div>
            <div>
              <div className="font-bold text-brown text-lg leading-tight tracking-tight">
                Архетип
              </div>
              <div className="text-brown-light text-[0.65rem] uppercase tracking-widest">
                Современная соционика
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-brown-mid hover:text-brown hover:bg-warm-white transition-all duration-200"
                >
                  {item.label}
                  {item.children && (
                    <span className="ml-1 text-[10px] opacity-60">▾</span>
                  )}
                </Link>
                {item.children && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-cream border border-beige rounded-2xl p-2 shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 rounded-xl text-sm text-brown-mid hover:text-brown hover:bg-warm-white transition-all duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + burger */}
          <div className="flex items-center gap-3">
            <Button href="/tipirovanie" size="sm" className="hidden md:inline-flex">
              Записаться
            </Button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 flex flex-col justify-center gap-[5px] items-center rounded-lg bg-warm-white border border-beige"
              aria-label="Открыть меню"
            >
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={navItems} />
    </>
  );
}
```

- [ ] **Step 2: Write MobileMenu**
```tsx
// src/components/layout/MobileMenu.tsx
"use client";
import Link from "next/link";
import { Button } from "@/components/shared/Button";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  if (!open) return null;
  return (
    <div className="md:hidden fixed inset-0 z-40 bg-cream/97 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col gap-2 overflow-y-auto">
      {items.map((item) => (
        <div key={item.href}>
          <Link
            href={item.href}
            onClick={onClose}
            className="block py-3 px-4 rounded-xl text-base font-medium text-brown-mid hover:text-brown hover:bg-warm-white"
          >
            {item.label}
          </Link>
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onClose}
              className="block py-2 px-8 text-sm text-brown-light hover:text-brown"
            >
              {child.label}
            </Link>
          ))}
        </div>
      ))}
      <div className="mt-4 border-t border-beige pt-4">
        <Button href="/tipirovanie" className="w-full justify-center" onClick={onClose}>
          Записаться на типирование
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Write Footer**
```tsx
// src/components/layout/Footer.tsx
import Link from "next/link";
import { socials, contact } from "@/lib/data";

const footerLinks = {
  Услуги: [
    { label: "Онлайн-типирование", href: "/tipirovanie" },
    { label: "Профориентация", href: "/tipirovanie#proforientaciya" },
    { label: "Стратегия жизни", href: "/tipirovanie#strategiya" },
    { label: "Для бизнеса", href: "/tipirovanie#korporativnoe" },
    { label: "English typing", href: "/en" },
  ],
  Курсы: [
    { label: "Современная Соционика 2026", href: "/kursy" },
    { label: "Развитие воли", href: "/kursy#will" },
    { label: "Отношения и типы", href: "/kursy#relations" },
  ],
  Материалы: [
    { label: "Статьи", href: "/stati" },
    { label: "О нас", href: "/o-nas" },
    { label: "Контакты", href: "/kontakt" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-beige bg-warm-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-terracotta flex items-center justify-center text-white font-bold text-lg">
                А
              </div>
              <span className="font-bold text-brown text-lg">Архетип</span>
            </Link>
            <p className="text-sm text-brown-light leading-relaxed mb-6 max-w-xs">
              Центр современной соционики с 2011 года. Профессиональное типирование, курсы и консультации.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-cream border border-beige flex items-center justify-center text-brown-mid hover:text-brown hover:border-terracotta transition-all duration-200"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brown mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-brown-light hover:text-brown transition-colors duration-150"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-beige pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-brown-light">
            © 2011–2026 ИП Процкий Тимур Сергеевич. Все права защищены.
          </p>
          <div className="flex gap-4">
            {[
              { label: "Конфиденциальность", href: "/privacy" },
              { label: "Оферта", href: "/oferta" },
              { label: "Контакты", href: "/kontakt" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-brown-light hover:text-brown transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Add Header and Footer to root layout**
```tsx
// src/app/layout.tsx — add inside <body>:
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// inside <body>:
<Header />
<main>{children}</main>
<Footer />
```

- [ ] **Step 5: Verify in browser**
```bash
npm run dev
```
Expected: Header with logo, nav links, terracotta CTA button. Footer with links and social icons.

- [ ] **Step 6: Commit**
```bash
git add src/components/layout/ src/app/layout.tsx
git commit -m "feat: add Header, MobileMenu, and Footer layout components"
```

---

## Phase 3: Home Page

### Task 5: Hero and WhatIsSocionics sections

**Files:**
- Create: `src/components/home/Hero.tsx`
- Create: `src/components/home/WhatIsSocionics.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Write Hero**
```tsx
// src/components/home/Hero.tsx
import { Button } from "@/components/shared/Button";

const SOCION_TYPES = ["ИЛЭ","СЭИ","ЭСЭ","ЛИИ","ЭИЭ","ЛСИ","СЛЭ","ИЭИ",
  "СЭЭ","ИЛИ","ЛИЭ","ЭСИ","ЛСЭ","ЭИИ","ИЭЭ","СЛИ"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Warm blob backgrounds */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-terracotta/8 blur-3xl -translate-x-1/2 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brown-light/10 blur-3xl translate-x-1/3 translate-y-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta/10 border border-terracotta/25 text-terracotta text-xs font-semibold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
            Центр современной соционики с 2011 года
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl text-brown mb-6">
            Узнай свой{" "}
            <em className="not-italic text-terracotta">
              психологический тип
            </em>
          </h1>

          <p className="text-lg md:text-xl text-brown-mid leading-relaxed mb-10 max-w-2xl">
            Профессиональное типирование, карьерное консультирование и
            онлайн-курсы. Помогаем понять себя и выстроить жизнь в согласии
            со своим психотипом.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Button href="/tipirovanie" size="lg">
              Пройти типирование
            </Button>
            <Button href="#about" variant="outline" size="lg">
              Узнать о соционике →
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-0">
            {[
              { num: "14+", label: "лет опыта" },
              { num: "14 000+", label: "клиентов" },
              { num: "200+", label: "курсов" },
              { num: "16", label: "типов личности" },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`pr-8 pl-0 ${i > 0 ? "pl-8 border-l border-beige" : ""}`}
              >
                <div className="text-2xl font-black text-terracotta leading-none mb-1">
                  {s.num}
                </div>
                <div className="text-xs text-brown-light">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Type chips */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block">
          <div className="bg-warm-white border border-beige rounded-3xl p-6 w-72">
            <p className="text-xs text-brown-light uppercase tracking-widest mb-1">16 социотипов</p>
            <p className="font-bold text-brown mb-4">Определи свой тип</p>
            <div className="grid grid-cols-4 gap-2">
              {SOCION_TYPES.map((t) => (
                <div
                  key={t}
                  className="bg-cream border border-beige rounded-lg p-2 text-center text-xs font-semibold text-brown-mid hover:border-terracotta hover:text-terracotta transition-colors cursor-default"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write WhatIsSocionics**
```tsx
// src/components/home/WhatIsSocionics.tsx
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

const features = [
  { icon: "🎯", title: "Точная диагностика", desc: "Живое типирование — не тест, а экспертный анализ. Вероятность ошибки минимальна." },
  { icon: "💼", title: "Карьера и профессия", desc: "Понимание типа помогает выбрать деятельность, в которой вы будете успешны и не выгорите." },
  { icon: "❤️", title: "Отношения", desc: "Соционика описывает интертипные отношения — узнайте, с кем вам легко и почему." },
  { icon: "📈", title: "Личностный рост", desc: "Развивайтесь опираясь на сильные стороны своего типа, а не вопреки природе." },
];

export function WhatIsSocionics() {
  return (
    <section id="about" className="py-24 bg-warm-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel>Что такое соционика</SectionLabel>
            <h2 className="text-3xl md:text-4xl text-brown mb-6">
              Система понимания людей и отношений
            </h2>
            <p className="text-brown-mid leading-relaxed mb-4">
              Современная соционика — научная психологическая модель,
              описывающая 16 типов личности на основе различий в восприятии
              информации и принятии решений.
            </p>
            <p className="text-brown-mid leading-relaxed mb-8">
              В отличие от поверхностных тестов, настоящее типирование
              проводится живым экспертом. Знание типа помогает выбрать
              профессию, построить отношения и раскрыть потенциал.
            </p>
            <Button href="/stati" variant="ghost">
              Читать статьи о соционике →
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 p-5 bg-cream border border-beige rounded-2xl hover:border-terracotta/40 hover:-translate-x-0 hover:translate-x-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-terracotta/10 border border-terracotta/20 flex items-center justify-center text-xl flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-brown mb-1">{f.title}</h4>
                  <p className="text-sm text-brown-mid">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Update page.tsx**
```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";
import { WhatIsSocionics } from "@/components/home/WhatIsSocionics";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsSocionics />
    </>
  );
}
```

- [ ] **Step 4: Verify in browser — check warm design, cream bg, terracotta accents**

- [ ] **Step 5: Commit**
```bash
git add src/components/home/Hero.tsx src/components/home/WhatIsSocionics.tsx src/app/page.tsx
git commit -m "feat: add Hero and WhatIsSocionics home sections"
```

---

### Task 6: ServicesPreview, TeamPreview, CoursesPreview, CtaBanner

**Files:**
- Create: `src/components/home/ServicesPreview.tsx`
- Create: `src/components/home/TeamPreview.tsx`
- Create: `src/components/home/CoursesPreview.tsx`
- Create: `src/components/home/CtaBanner.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Write ServicesPreview**
Show the 3 services with `id` in `["online", "career", "questionnaire"]` from `data.ts`. These 3 have the most relevant prices for a homepage preview.
```tsx
// src/components/home/ServicesPreview.tsx
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

const PREVIEW_IDS = ["online", "career", "questionnaire"];

export function ServicesPreview() {
  const preview = PREVIEW_IDS.map((id) => services.find((s) => s.id === id)!);
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Услуги</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown mb-4">Типирование и консультации</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Выберите формат. Все данные строго конфиденциальны.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {preview.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
        <div className="text-center">
          <Button href="/tipirovanie" variant="outline">Все услуги и цены →</Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Write TeamPreview**
```tsx
// src/components/home/TeamPreview.tsx
import { team } from "@/lib/data";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

export function TeamPreview() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Эксперты</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown">Кто вас типирует</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {team.map((m) => (
            <div key={m.id} className="flex gap-6 bg-cream border border-beige rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.colorClass} flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}>
                {m.initials}
              </div>
              <div>
                <h3 className="font-bold text-brown text-xl mb-1">{m.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta mb-3">{m.role}</p>
                <p className="text-sm text-brown-mid leading-relaxed mb-4">{m.bio}</p>
                <div className="flex gap-6">
                  {m.stats.map((s) => (
                    <div key={s.label}>
                      <div className="font-black text-terracotta text-lg leading-none">{s.value}</div>
                      <div className="text-xs text-brown-light">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button href="/o-nas" variant="outline">Подробнее о нас →</Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Write CoursesPreview**
Show first 2 courses from `data.ts`. Note: `courses[0].href` and `courses[1].href` point to the original site (`archetype-center.ru/kurs/`) — this is intentional since the purchase flow stays on the old platform for now.
```tsx
// src/components/home/CoursesPreview.tsx
import { courses } from "@/lib/data";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

export function CoursesPreview() {
  const preview = courses.slice(0, 2);
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Обучение</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown mb-4">Онлайн-курсы</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Изучайте соционику системно — от основ до экспертного уровня.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {preview.map((c) => (
            <div key={c.id} className="bg-warm-white border border-beige rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-300">
              <div className={`p-8 min-h-36 flex flex-col justify-end course-${c.colorClass}`}>
                <h3 className="font-bold text-white text-xl">{c.title}</h3>
                <p className="text-white/70 text-sm mt-1">{c.subtitle}</p>
              </div>
              <div className="p-6 flex items-center justify-between border-t border-beige">
                <div>
                  <p className="text-xs text-brown-light mb-1">Стоимость</p>
                  <p className="text-2xl font-black text-brown">{c.price}</p>
                </div>
                <Button href={c.href} external={c.href.startsWith("http")}>Подробнее</Button>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button href="/kursy" variant="outline">Все курсы →</Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Write ArticlesPreview (static placeholder until Sanity is set up in Phase 5)**
```tsx
// src/components/home/ArticlesPreview.tsx
// NOTE: this component is a static placeholder.
// After Task 10 (Sanity setup), replace static articles array
// with: const articles = await sanityClient.fetch(ARTICLES_QUERY)
// and add { next: { tags: ["articles"] } } to the fetch options.
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

const STATIC_ARTICLES = [
  { title: "Что такое современная соционика?", category: "Основы", excerpt: "Подробное введение: история, принципы, 16 типов." },
  { title: "Почему тесты по соционике не работают? 7 причин", category: "Мифы", excerpt: "Разбираем онлайн-тесты и объясняем, почему они ошибаются." },
  { title: "8 способов применения соционики в жизни", category: "Карьера", excerpt: "Карьера, отношения, личностный рост через призму типа." },
];

export function ArticlesPreview() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Материалы</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown">Читать и смотреть</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {STATIC_ARTICLES.map((a) => (
            <div key={a.title} className="bg-cream border border-beige rounded-2xl p-6 flex flex-col gap-3">
              <span className="text-xs font-semibold text-terracotta uppercase tracking-wider">{a.category}</span>
              <h3 className="font-bold text-brown leading-snug">{a.title}</h3>
              <p className="text-sm text-brown-mid flex-1">{a.excerpt}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button href="/stati" variant="outline">Все статьи →</Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Write CtaBanner**
```tsx
// src/components/home/CtaBanner.tsx
import { Button } from "@/components/shared/Button";

export function CtaBanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-terracotta/15 to-brown-light/15 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_30%_50%,rgba(196,113,74,0.2),transparent)] pointer-events-none" />
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-5">Начните прямо сейчас</p>
        <h2 className="text-3xl md:text-4xl text-brown mb-4">Готовы узнать свой тип?</h2>
        <p className="text-brown-mid mb-8">Запишитесь на типирование к эксперту. Это изменит то, как вы понимаете себя и окружающих.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/tipirovanie" size="lg">Записаться на типирование</Button>
          <Button href="https://t.me/socionics24" variant="outline" size="lg" external>Написать в Telegram</Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6: Compose all into page.tsx**
```tsx
// src/app/page.tsx
import { Hero } from "@/components/home/Hero";
import { WhatIsSocionics } from "@/components/home/WhatIsSocionics";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { TeamPreview } from "@/components/home/TeamPreview";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { ArticlesPreview } from "@/components/home/ArticlesPreview";
import { CtaBanner } from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhatIsSocionics />
      <ServicesPreview />
      <TeamPreview />
      <CoursesPreview />
      <ArticlesPreview />
      <CtaBanner />
    </>
  );
}
```

- [ ] **Step 7: After Task 10 (Sanity), upgrade ArticlesPreview to fetch live data**
Replace static array in `ArticlesPreview.tsx` with:
```tsx
// src/components/home/ArticlesPreview.tsx (updated after Sanity setup)
import { sanityClient } from "@/sanity/client";
import { ARTICLES_QUERY } from "@/sanity/queries";
import { ArticleCard } from "@/components/pages/ArticleCard";
// ...
const all = await sanityClient.fetch(ARTICLES_QUERY, {}, { next: { tags: ["articles"] } });
const articles = all.slice(0, 3);
```

- [ ] **Step 8: Verify full home page scrolls correctly through all sections**

- [ ] **Step 9: Commit**
```bash
git commit -m "feat: complete home page — services, team, courses, articles, CTA sections"
```

---

## Phase 4: Inner Pages

### Task 7: /tipirovanie page

**Files:**
- Create: `src/app/tipirovanie/page.tsx`
- Create: `src/components/pages/ServiceCard.tsx`

- [ ] **Step 1: Write ServiceCard component**
```tsx
// src/components/pages/ServiceCard.tsx
import { Button } from "@/components/shared/Button";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className={`flex flex-col bg-warm-white border rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${service.featured ? "border-terracotta/40 bg-terracotta/5" : "border-beige"}`}>
      <div className="text-xs font-bold uppercase tracking-widest text-terracotta bg-terracotta/10 border border-terracotta/20 rounded-full px-3 py-1 self-start mb-4">
        {service.badge ?? "Услуга"}
      </div>
      <h3 className="text-xl font-bold text-brown mb-3">{service.title}</h3>
      <p className="text-brown-mid text-sm leading-relaxed mb-6 flex-1">{service.description}</p>
      <div className="mb-5">
        {service.priceFrom && <p className="text-xs text-brown-light uppercase tracking-wide mb-1">от</p>}
        <span className="text-3xl font-black text-brown">{service.price}</span>
        {service.priceOld && <span className="ml-3 text-sm text-brown-light line-through">{service.priceOld}</span>}
      </div>
      <ul className="flex flex-col gap-2 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm text-brown-mid border-b border-beige pb-2 last:border-b-0 last:pb-0">
            <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs flex-shrink-0">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <Button href={service.href} variant={service.featured ? "primary" : "outline"}>
        Записаться
      </Button>
    </div>
  );
}
```

- [ ] **Step 2: Write /tipirovanie page** with PageHero, ServiceCard grid from `data.ts`, "Как это работает" steps, confidentiality notice, payment methods, CTA

- [ ] **Step 3: Add metadata**
```tsx
export const metadata = {
  title: "Типирование",
  description: "Онлайн-типирование по соционике. Определите ваш психологический тип с экспертом.",
};
```

- [ ] **Step 4: Verify all prices match scraped data**

- [ ] **Step 5: Commit**
```bash
git commit -m "feat: add /tipirovanie page with all services and pricing"
```

---

### Task 8: /kursy, /o-nas, /en, /privacy, /oferta pages

**Files:**
- Create: `src/app/kursy/page.tsx`
- Create: `src/app/o-nas/page.tsx`
- Create: `src/app/en/page.tsx`
- Create: `src/app/privacy/page.tsx`
- Create: `src/app/oferta/page.tsx`
- Create: `src/components/pages/CourseCard.tsx`
- Create: `src/components/pages/TeamCard.tsx`

- [ ] **Step 1: Write CourseCard** — gradient header section, features list, price, buy button

- [ ] **Step 2: Write /kursy page** — PageHero + CourseCard grid from `data.ts` + freeResources section

- [ ] **Step 3: Write TeamCard** — avatar with initials, name, role, bio, stats

- [ ] **Step 4: Write /o-nas page** — PageHero + TeamCard grid + center history (since 2011) + CTA

- [ ] **Step 5: Write /en page** — static English landing with socionics/psychosophy explanation, services overview, contact CTA.
Content source (all scraped from archetype-center.ru/en/):
- Heading: "Socionics and psychosophy. What are they about?"
- Socionics: 16 psychological types, inborn and unchanging, processes information differently per type (Logic/Ethics/Sensation/Intuition pairs)
- Psychosophy: 4 priorities (Emotion/Physics/Will/Logic), 24 types, complements socionics
- CTA: "Determine your type: online typing in English" → `/kontakt`
- Contact: info@archetype-center.ru

- [ ] **Step 6: Write /privacy and /oferta** — import text from `legal.ts`, render in a simple prose layout

- [ ] **Step 7: Add metadata to each page**

- [ ] **Step 8: Commit**
```bash
git commit -m "feat: add kursy, o-nas, en, privacy, oferta pages"
```

---

### Task 9: Contact page and Resend API route

**Files:**
- Create: `src/app/kontakt/page.tsx`
- Create: `src/components/shared/ContactForm.tsx`
- Create: `src/app/api/contact/route.ts`

- [ ] **Step 1: Install Resend**
```bash
npm install resend
```

- [ ] **Step 2: Write ContactForm component**
```tsx
// src/components/shared/ContactForm.tsx
"use client";
import { useState } from "react";
import { Button } from "./Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // Honeypot check
    if (data.website) { setStatus("sent"); return; }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? "sent" : "error");
  }

  if (status === "sent") {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">✅</div>
        <p className="text-brown font-semibold">Сообщение отправлено!</p>
        <p className="text-brown-mid text-sm mt-2">Мы ответим в течение дня.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot */}
      <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" />

      {[
        { name: "name", label: "Ваше имя", type: "text", placeholder: "Иван Иванов", required: true },
        { name: "contact", label: "Telegram / Email", type: "text", placeholder: "@username или email@example.com", required: true },
      ].map((f) => (
        <div key={f.name}>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">{f.label}</label>
          <input name={f.name} type={f.type} placeholder={f.placeholder} required={f.required}
            className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown placeholder:text-brown-light focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
          />
        </div>
      ))}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">Тема</label>
        <select name="subject"
          className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
        >
          <option value="">Выберите...</option>
          {["Онлайн-типирование","Профориентация","Стратегия жизни","Корпоративное типирование","Курс «Современная Соционика»","Курс «Развитие воли»","Другое"].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">Сообщение</label>
        <textarea name="message" rows={4} placeholder="Опишите ваш запрос..."
          className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown placeholder:text-brown-light focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all resize-none"
        />
      </div>

      <Button type="submit" disabled={status === "sending"} className="justify-center">
        {status === "sending" ? "Отправка..." : "Отправить сообщение"}
      </Button>

      {status === "error" && (
        <p className="text-red-600 text-sm text-center">Ошибка отправки. Напишите нам напрямую: info@archetype-center.ru</p>
      )}
    </form>
  );
}
```

- [ ] **Step 3: Write API route**
```ts
// src/app/api/contact/route.ts
import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-process rate limiting (per-instance, sufficient for low-traffic site)
const ipCounts = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipCounts.get(ip);
  if (!entry || now > entry.reset) {
    ipCounts.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const { name, contact, subject, message, website } = await req.json();

  // Honeypot
  if (website) return NextResponse.json({ ok: true });

  if (!name || !contact) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  await resend.emails.send({
    from: "Archetype Contact <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? "info@archetype-center.ru",
    // NOTE: "onboarding@resend.dev" is Resend's sandbox sender — works only for
    // the account owner's email. For production, verify a custom domain at
    // resend.com/domains and replace with e.g. "noreply@archetype-center.ru"
    subject: `Новый запрос: ${subject || "без темы"}`,
    text: `Имя: ${name}\nКонтакт: ${contact}\nТема: ${subject}\n\n${message}`,
  });

  return NextResponse.json({ ok: true });
}
```

- [ ] **Step 4: Create .env.local**
```bash
# .env.local (не коммитить!)
RESEND_API_KEY=re_your_key_here
CONTACT_EMAIL=info@archetype-center.ru
```

- [ ] **Step 5: Add .env.local to .gitignore**
```bash
echo ".env.local" >> .gitignore
```

- [ ] **Step 6: Write /kontakt page** — PageHero, contact methods (email/Telegram/VK), ContactForm, links to /privacy and /oferta

- [ ] **Step 7: Test form locally with a real Resend API key**

- [ ] **Step 8: Commit**
```bash
git add src/app/kontakt/ src/components/shared/ContactForm.tsx src/app/api/contact/ .gitignore
git commit -m "feat: add /kontakt page with Resend contact form"
```

---

## Phase 5: Sanity CMS + Articles

### Task 10: Set up Sanity project and schemas

**Files:**
- Create: `sanity.config.ts`
- Create: `src/sanity/schema/article.ts`
- Create: `src/sanity/schema/author.ts`
- Create: `src/sanity/client.ts`
- Create: `src/sanity/queries.ts`

- [ ] **Step 1: Install Sanity packages**
```bash
npm install next-sanity @sanity/image-url
npm install --save-dev sanity
```

- [ ] **Step 2: Create Sanity project at sanity.io**
Go to sanity.io/manage → New Project → name: "archetype-center" → dataset: "production"
Save: Project ID and Dataset name.

- [ ] **Step 3: Write Article schema**
```ts
// src/sanity/schema/article.ts
import { defineField, defineType } from "sanity";

export const articleSchema = defineType({
  name: "article",
  title: "Статья",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Заголовок", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "URL (slug)", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "author", title: "Автор", type: "reference", to: [{ type: "author" }] }),
    defineField({ name: "publishedAt", title: "Дата публикации", type: "datetime" }),
    defineField({
      name: "category",
      title: "Категория",
      type: "string",
      options: {
        list: [
          { title: "Основы", value: "osnovy" },
          { title: "Карьера", value: "kariera" },
          { title: "Отношения", value: "otnosheniya" },
          { title: "Мифы", value: "mify" },
        ],
      },
    }),
    defineField({ name: "excerpt", title: "Краткое описание", type: "text", rows: 3 }),
    defineField({ name: "body", title: "Содержание", type: "array", of: [{ type: "block" }, { type: "image" }] }),
    defineField({ name: "coverImage", title: "Обложка", type: "image", options: { hotspot: true } }),
    defineField({ name: "seoTitle", title: "SEO заголовок (необязательно)", type: "string" }),
    defineField({ name: "seoDescription", title: "SEO описание (необязательно)", type: "text", rows: 2 }),
  ],
  preview: { select: { title: "title", media: "coverImage" } },
});
```

- [ ] **Step 4: Write Author schema**
```ts
// src/sanity/schema/author.ts
import { defineField, defineType } from "sanity";

export const authorSchema = defineType({
  name: "author",
  title: "Автор",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Имя", type: "string" }),
    defineField({ name: "role", title: "Роль", type: "string" }),
    defineField({ name: "bio", title: "Биография", type: "text" }),
    defineField({ name: "image", title: "Фото", type: "image" }),
  ],
});
```

- [ ] **Step 5: Write sanity.config.ts**
```ts
// sanity.config.ts
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { articleSchema } from "./src/sanity/schema/article";
import { authorSchema } from "./src/sanity/schema/author";

export default defineConfig({
  name: "archetype",
  title: "Центр Архетип",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  plugins: [structureTool()],
  schema: { types: [articleSchema, authorSchema] },
});
```

- [ ] **Step 6: Write Sanity client**
```ts
// src/sanity/client.ts
import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-01-01",
  useCdn: true,
});
```

- [ ] **Step 7: Write GROQ queries**
```ts
// src/sanity/queries.ts
export const ARTICLES_QUERY = `
  *[_type == "article"] | order(publishedAt desc) {
    _id, title, slug, publishedAt, category, excerpt,
    "coverImage": coverImage.asset->url,
    author->{ name, role }
  }
`;

export const ARTICLE_BY_SLUG_QUERY = `
  *[_type == "article" && slug.current == $slug][0] {
    _id, title, slug, publishedAt, category, excerpt, body,
    "coverImage": coverImage.asset->url,
    author->{ name, role },
    seoTitle, seoDescription
  }
`;

export const ARTICLE_SLUGS_QUERY = `
  *[_type == "article"]{ "slug": slug.current }
`;
```

- [ ] **Step 8: Add env vars to .env.local**
```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_token
SANITY_REVALIDATE_SECRET=your_random_secret_here
```

- [ ] **Step 9: Commit**
```bash
git add src/sanity/ sanity.config.ts
git commit -m "feat: set up Sanity schemas, client, and GROQ queries"
```

---

### Task 11: Articles list page with SSG pagination

**Files:**
- Create: `src/app/stati/page.tsx`
- Create: `src/app/stati/page/[page]/page.tsx`
- Create: `src/components/pages/ArticleCard.tsx`
- Create: `src/components/shared/Pagination.tsx`

- [ ] **Step 1: Write ArticleCard**
```tsx
// src/components/pages/ArticleCard.tsx
import Link from "next/link";
import Image from "next/image";

const categoryLabels: Record<string, string> = {
  osnovy: "Основы",
  kariera: "Карьера",
  otnosheniya: "Отношения",
  mify: "Мифы",
};

export function ArticleCard({ article }: { article: any }) {
  return (
    <Link href={`/stati/${article.slug.current}`} className="group flex flex-col bg-warm-white border border-beige rounded-2xl overflow-hidden hover:border-terracotta/40 hover:-translate-y-1 transition-all duration-300">
      {article.coverImage && (
        <div className="aspect-video overflow-hidden">
          <Image src={article.coverImage} alt={article.title} width={600} height={340} className="object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      )}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-terracotta bg-terracotta/10 px-3 py-1 rounded-full self-start">
          {categoryLabels[article.category] ?? article.category}
        </span>
        <h3 className="font-bold text-brown text-lg leading-snug group-hover:text-terracotta transition-colors">{article.title}</h3>
        {article.excerpt && <p className="text-sm text-brown-mid leading-relaxed flex-1">{article.excerpt}</p>}
        <span className="text-sm font-semibold text-terracotta">Читать →</span>
      </div>
    </Link>
  );
}
```

- [ ] **Step 2: Write Pagination**
```tsx
// src/components/shared/Pagination.tsx
import Link from "next/link";

export function Pagination({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex justify-center gap-2 mt-12">
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={`/stati/page/${p}`}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
            p === current
              ? "bg-terracotta text-white"
              : "bg-warm-white border border-beige text-brown-mid hover:border-terracotta hover:text-terracotta"
          }`}
        >
          {p}
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Write /stati/page/[page]/page.tsx**
```tsx
// src/app/stati/page/[page]/page.tsx
import { sanityClient } from "@/sanity/client";
import { ARTICLES_QUERY } from "@/sanity/queries";
import { ArticleCard } from "@/components/pages/ArticleCard";
import { Pagination } from "@/components/shared/Pagination";
import { PageHero } from "@/components/shared/PageHero";
import { notFound } from "next/navigation";

const PAGE_SIZE = 9;

export async function generateStaticParams() {
  const articles = await sanityClient.fetch(ARTICLES_QUERY);
  const total = Math.ceil(articles.length / PAGE_SIZE);
  return Array.from({ length: total }, (_, i) => ({ page: String(i + 1) }));
}

export default async function ArticlesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  if (isNaN(pageNum) || pageNum < 1) notFound();

  const all = await sanityClient.fetch(ARTICLES_QUERY, {}, { next: { tags: ["articles"] } });
  const total = Math.ceil(all.length / PAGE_SIZE);
  if (pageNum > total && total > 0) notFound();

  const articles = all.slice((pageNum - 1) * PAGE_SIZE, pageNum * PAGE_SIZE);

  return (
    <>
      <PageHero label="Материалы" title="Статьи" subtitle="Читайте о соционике, типах и практическом применении." />
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a: any) => <ArticleCard key={a._id} article={a} />)}
          </div>
          {total > 1 && <Pagination current={pageNum} total={total} />}
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 4: Write /stati/page.tsx redirect**
```tsx
// src/app/stati/page.tsx
import { redirect } from "next/navigation";
export default function StatiRedirect() {
  redirect("/stati/page/1");
}
```

- [ ] **Step 5: Commit**
```bash
git commit -m "feat: add /stati articles list with SSG pagination"
```

---

### Task 12: Article detail page

**Files:**
- Create: `src/app/stati/[slug]/page.tsx`
- Create: `src/components/pages/ArticleBody.tsx`

- [ ] **Step 1: Install Portable Text renderer**
```bash
npm install @portabletext/react
```

- [ ] **Step 2: Write ArticleBody**
```tsx
// src/components/pages/ArticleBody.tsx
import { PortableText } from "@portabletext/react";

export function ArticleBody({ body }: { body: any[] }) {
  return (
    <div className="prose prose-stone max-w-none
      prose-headings:font-serif prose-headings:text-brown
      prose-p:text-brown-mid prose-p:leading-relaxed
      prose-a:text-terracotta prose-a:no-underline hover:prose-a:underline
      prose-strong:text-brown prose-img:rounded-2xl">
      <PortableText value={body} />
    </div>
  );
}
```

- [ ] **Step 3: Install Tailwind typography plugin**
```bash
npm install @tailwindcss/typography
```
Add to globals.css:
```css
@plugin "@tailwindcss/typography";
```

- [ ] **Step 4: Write /stati/[slug]/page.tsx**
```tsx
// src/app/stati/[slug]/page.tsx
import { sanityClient } from "@/sanity/client";
import { ARTICLE_BY_SLUG_QUERY, ARTICLE_SLUGS_QUERY, ARTICLES_QUERY } from "@/sanity/queries";
import { ArticleBody } from "@/components/pages/ArticleBody";
import { ArticleCard } from "@/components/pages/ArticleCard";
import { Button } from "@/components/shared/Button";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const slugs = await sanityClient.fetch(ARTICLE_SLUGS_QUERY);
  return slugs.map((s: any) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await sanityClient.fetch(ARTICLE_BY_SLUG_QUERY, { slug });
  if (!article) return {};
  return {
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
    openGraph: { images: article.coverImage ? [article.coverImage] : [] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await sanityClient.fetch(ARTICLE_BY_SLUG_QUERY, { slug }, { next: { tags: ["articles"] } });
  if (!article) notFound();

  const recent = await sanityClient.fetch(ARTICLES_QUERY);
  const related = recent.filter((a: any) => a.slug.current !== slug).slice(0, 3);

  return (
    <>
      <article className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-8">
            {/* Use categoryLabels from ArticleCard for Russian display */}
        {(() => {
          const labels: Record<string, string> = { osnovy:"Основы", kariera:"Карьера", otnosheniya:"Отношения", mify:"Мифы" };
          return <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">{labels[article.category] ?? article.category}</span>;
        })()}
            <h1 className="text-3xl md:text-4xl text-brown mt-3 mb-4">{article.title}</h1>
            {article.author && (
              <p className="text-sm text-brown-mid">{article.author.name} · {new Date(article.publishedAt).toLocaleDateString("ru-RU")}</p>
            )}
          </div>
          {article.body && <ArticleBody body={article.body} />}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-warm-white border-t border-beige">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-bold text-brown mb-8">Читать ещё</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a: any) => <ArticleCard key={a._id} article={a} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-brown mb-4">Хотите узнать свой тип?</h2>
          <p className="text-brown-mid mb-6">Запишитесь на типирование к эксперту.</p>
          <Button href="/tipirovanie" size="lg">Записаться</Button>
        </div>
      </section>
    </>
  );
}
```

- [ ] **Step 5: Commit**
```bash
git commit -m "feat: add /stati/[slug] article detail page with Portable Text"
```

---

### Task 13: ISR revalidation webhook

**Files:**
- Create: `src/app/api/revalidate/route.ts`

- [ ] **Step 1: Write revalidate route**
```ts
// src/app/api/revalidate/route.ts
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  revalidateTag("articles");
  return NextResponse.json({ revalidated: true, now: Date.now() });
}
```

- [ ] **Step 2: Configure Sanity webhook**
Go to sanity.io/manage → project → API → Webhooks → Add webhook:
- URL: `https://archetype-center.ru/api/revalidate?secret=YOUR_SECRET`
- Dataset: production
- Trigger on: Create, Update, Delete
- Filter: `_type == "article"`

- [ ] **Step 3: Commit**
```bash
git commit -m "feat: add /api/revalidate ISR webhook for Sanity articles"
```

---

## Phase 6: SEO and Open Graph

### Task 14: Sitemap, robots, OG image

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Create: `public/og-image.jpg` (design manually or use a placeholder)

- [ ] **Step 1: Write sitemap.ts**
```ts
// src/app/sitemap.ts
import { MetadataRoute } from "next";
import { sanityClient } from "@/sanity/client";
import { ARTICLE_SLUGS_QUERY } from "@/sanity/queries";

const BASE = "https://archetype-center.ru";

const staticRoutes = ["/", "/tipirovanie", "/kursy", "/stati", "/o-nas", "/kontakt", "/en"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await sanityClient.fetch(ARTICLE_SLUGS_QUERY);
  const articleRoutes = slugs.map((s: any) => ({
    url: `${BASE}/stati/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${BASE}${r}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: r === "/" ? 1.0 : 0.8,
    })),
    ...articleRoutes,
  ];
}
```

- [ ] **Step 2: Write robots.ts**
```ts
// src/app/robots.ts
import { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://archetype-center.ru/sitemap.xml",
  };
}
```

- [ ] **Step 3: Add default OG image to root layout metadata**
```ts
openGraph: {
  images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
}
```

- [ ] **Step 4: Commit**
```bash
git commit -m "feat: add sitemap.xml, robots.txt, and OG image metadata"
```

---

## Phase 7: Deploy

### Task 15: Deploy to Vercel and configure domain

- [ ] **Step 1: Push all changes to GitHub**
```bash
git push origin master
```

- [ ] **Step 2: Import project in Vercel**
Go to vercel.com → New Project → Import `ravenMVA/archetype-website`

- [ ] **Step 3: Add all environment variables in Vercel Dashboard**
```
NEXT_PUBLIC_SANITY_PROJECT_ID   = [your project id]
NEXT_PUBLIC_SANITY_DATASET      = production
SANITY_API_TOKEN                = [your token]
SANITY_REVALIDATE_SECRET        = [random string]
RESEND_API_KEY                  = [your key]
CONTACT_EMAIL                   = info@archetype-center.ru
```

- [ ] **Step 4: Deploy and verify**
Expected: Build passes, all pages load, no 404s.

- [ ] **Step 5: Configure custom domain**
Vercel Dashboard → Project → Settings → Domains → Add `archetype-center.ru`
Add DNS records as shown by Vercel.

- [ ] **Step 6: Verify domain is live**
```bash
curl -I https://archetype-center.ru
```
Expected: HTTP 200.

- [ ] **Step 7: Final commit**
```bash
git commit --allow-empty -m "chore: deploy to Vercel with custom domain"
git push
```

---

## Summary Checklist

- [ ] Phase 1: Foundation (Next.js + Tailwind v4 + data)
- [ ] Phase 2: Layout (Header + Footer + shared components)
- [ ] Phase 3: Home page (all sections)
- [ ] Phase 4: Inner pages (tipirovanie, kursy, o-nas, en, legal, kontakt + form)
- [ ] Phase 5: Sanity + articles (schemas, list, detail, ISR)
- [ ] Phase 6: SEO (sitemap, robots, OG)
- [ ] Phase 7: Deploy (Vercel + domain)
