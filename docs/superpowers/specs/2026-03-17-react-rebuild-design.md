# Дизайн-спецификация: Центр «Архетип» — React Rebuild

**Дата:** 2026-03-17
**Статус:** Утверждено
**Стек:** Next.js 15 App Router + Tailwind CSS v4 + TypeScript + Sanity CMS + Vercel

---

## 1. Цель

Полная перестройка сайта archetype-center.ru на современном React-стеке.
Все страницы — собственные, без ссылок на старый WordPress-сайт.
Это **полный rebuild с нуля** — никакой CSS и JS из старого статичного сайта не переносится.

**Разделение ответственности за контент:**
- **Sanity CMS** — только статьи (клиент добавляет/редактирует без кода)
- **`lib/data.ts`** — цены, услуги, курсы, команда (меняет разработчик)

---

## 2. Стек

| Слой | Технология | Причина |
|---|---|---|
| Фреймворк | Next.js 15 App Router | SSG/SSR, SEO, файловый роутинг, Vercel-нативный |
| Стили | Tailwind CSS v4 | Конфигурация через `@theme` в CSS (без `tailwind.config.ts`) |
| Язык | TypeScript | Типобезопасность |
| CMS | Sanity (hosted studio) | Клиент добавляет статьи через браузер |
| Форма | Resend (Vercel Marketplace) | Email-доставка, бесплатный тариф, API route в Next.js |
| Деплой | Vercel | Автодеплой из GitHub, preview per PR |
| Шрифты | Playfair Display (заголовки) + Inter (тело) | Тепло + читаемость |

---

## 3. Визуальный стиль: Warm & Human

**Это полный новый дизайн.** Старый тёмный стиль (navy, glassmorphism, неоновые акценты) полностью заменяется.

### Палитра (через Tailwind `@theme`)
```css
--color-cream:           #FDFAF6   /* фон страниц */
--color-warm-white:      #F5F0E8   /* фон карточек */
--color-beige:           #E8DDD0   /* границы, разделители */
--color-terracotta:      #C4714A   /* основной акцент — CTA, ссылки */
--color-terracotta-dark: #A85A35   /* hover */
--color-brown:           #2D1B0E   /* основной текст */
--color-brown-mid:       #6B4423   /* второстепенный текст */
--color-brown-light:     #9C6B4A   /* подписи, мета */
```

### Типографика
- **Playfair Display** — H1, H2, H3 (в т.ч. italic для акцентов)
- **Inter** — body, nav, UI элементы

### Элементы
- Скругления: `rounded-2xl` / `rounded-3xl`
- Органические SVG-blob как декоративный фон секций (тёплые тона)
- Hover на карточках: `translateY(-3px)`, лёгкая тень
- Без тёмных фонов, без glassmorphism, без неона

---

## 4. Страницы и маршруты

```
/                    → Главная (гибридный лендинг)
/tipirovanie         → Типирование и цены
/kursy               → Курсы
/stati               → Список статей
/stati/[slug]        → Отдельная статья
/o-nas               → О нас / Команда
/kontakt             → Контакты + форма
/en                  → English landing page
/privacy             → Политика конфиденциальности
/oferta              → Договор-оферта
```

### 4.1 Главная `/`
1. **Hero** — H1, подзаголовок, 2 CTA («Пройти типирование» / «Узнать о соционике»), blob-фон
2. **Что такое соционика** — 4 фичи с иконками
3. **Услуги** — 3 карточки-превью → ссылка на `/tipirovanie`
4. **Команда** — Тимур + Катерина → ссылка на `/o-nas`
5. **Курсы** — 2 карточки-превью → ссылка на `/kursy`
6. **Статьи** — 3 последних из Sanity → ссылка на `/stati`
7. **CTA-баннер** — «Записаться»
8. **Мини-контакт** — email, Telegram, соцсети

### 4.2 Типирование `/tipirovanie`
- Сетка карточек услуг с ценами (данные из `lib/data.ts`)
- Дополнительные услуги (дети, корпоративное, консультация)
- Блок «Как это работает» (3–4 шага)
- Раздел «Конфиденциальность» (видео не публикуются)
- Способы оплаты (Тинькофф, QR, рассрочка «Долями»)
- CTA

### 4.3 Курсы `/kursy`
- Карточки курсов с ценами и содержанием (данные из `lib/data.ts`)
- Секция «Бесплатно»: YouTube-плейлисты, PDF таблица типов, Boosty — статические ссылки в `lib/data.ts`
- CTA

### 4.4 Статьи `/stati` и `/stati/page/[page]`
- Сетка карточек (заголовок, категория, дата, превью)
- **Пагинация:** path-based (`/stati/page/2`) — совместима с SSG через `generateStaticParams`
- `/stati` редиректит на `/stati/page/1`
- По 9 статей на страницу
- Дополнительный маршрут: `src/app/stati/page/[page]/page.tsx`

### 4.5 Статья `/stati/[slug]`
- Заголовок, дата, автор, обложка
- Контент через Sanity Portable Text
- Секция «Читать ещё» (3 похожие статьи)
- CTA-баннер

### 4.6 О нас `/o-nas`
- Карточки команды (Тимур Процкий, Катерина Попова)
- Биографии, статистика (8000+ консультаций, 6000+ типирований)
- История центра (с 2011 года)
- CTA

### 4.7 Контакты `/kontakt`
- **Форма:** имя, Telegram/email, тема, сообщение
- **Backend:** POST `/api/contact` → Resend API → письмо на `info@archetype-center.ru`
- **Переменные:** `RESEND_API_KEY`
- Защита от спама: honeypot-поле + rate limiting через Vercel Edge
- Контактные методы: email, Telegram, VK, YouTube
- Ссылки на `/privacy` и `/oferta`

### 4.8 English `/en`
- Отдельный статичный лендинг на английском
- Hero, краткое описание услуг, CTA (email/Telegram)
- Данные в `lib/data.ts` под ключом `en`

### 4.9 Юридические страницы `/privacy`, `/oferta`
- Статичный текст, данные в `lib/data.ts` или отдельных `.ts` файлах
- Минималистичный layout (только хедер + футер + текст)

---

## 5. Компонентная структура

```
archetype-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── tipirovanie/page.tsx
│   │   ├── kursy/page.tsx
│   │   ├── stati/
│   │   │   ├── page.tsx                ← redirect → /stati/page/1
│   │   │   ├── page/
│   │   │   │   └── [page]/page.tsx     ← SSG список с generateStaticParams
│   │   │   └── [slug]/page.tsx
│   │   ├── o-nas/page.tsx
│   │   ├── kontakt/page.tsx
│   │   ├── en/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── oferta/page.tsx
│   │   └── api/
│   │       ├── contact/route.ts        ← POST → Resend
│   │       └── revalidate/route.ts     ← Sanity webhook → ISR
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── WhatIsSocionics.tsx
│   │   │   ├── ServicesPreview.tsx
│   │   │   ├── TeamPreview.tsx
│   │   │   ├── CoursesPreview.tsx
│   │   │   ├── ArticlesPreview.tsx
│   │   │   └── CtaBanner.tsx
│   │   ├── pages/
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── CourseCard.tsx
│   │   │   ├── ArticleCard.tsx
│   │   │   ├── ArticleBody.tsx         ← Portable Text рендер
│   │   │   └── TeamCard.tsx
│   │   └── shared/
│   │       ├── Button.tsx
│   │       ├── SectionLabel.tsx
│   │       ├── PageHero.tsx
│   │       ├── ContactForm.tsx
│   │       └── Pagination.tsx
│   ├── lib/
│   │   ├── data.ts                     ← услуги, курсы, команда, бесплатные ресурсы, EN контент
│   │   ├── legal.ts                    ← тексты privacy и oferta
│   │   └── types.ts
│   └── sanity/
│       ├── client.ts
│       ├── queries.ts                  ← GROQ запросы
│       └── schema/
│           ├── article.ts
│           └── author.ts
├── public/
│   ├── favicon.ico                     ← нужно предоставить клиенту
│   └── og-image.jpg                    ← OG-изображение по умолчанию
├── sanity.config.ts                    ← конфиг hosted Sanity Studio
├── next.config.ts
└── package.json
```

**Примечание:** Sanity Studio — **hosted** (`archetype.sanity.studio`), не embedded в Next.js. `sanity.config.ts` нужен для типов и конфигурации схем, которые деплоятся в Sanity отдельно.

---

## 6. Sanity CMS

### Схемы

**Article:**
```ts
title         string
slug          slug (auto)
author        reference → Author
publishedAt   datetime
category      string: 'основы' | 'карьера' | 'отношения' | 'мифы'
excerpt       text (краткое описание, используется как meta description)
body          Portable Text
coverImage    image
seoTitle      string (опционально, fallback → title)
seoDescription string (опционально, fallback → excerpt)
```

**Author:**
```ts
name    string
role    string
bio     text
image   image
```

### Доступ клиента
- URL: `archetype.sanity.studio`
- Клиент (Тимур/Катерина) логинится через email
- Добавляет статьи через визуальный редактор (как Notion)
- Публикация → Sanity вызывает webhook → Vercel ревалидирует страницы

### ISR (Incremental Static Regeneration)
- Sanity webhook POST на `/api/revalidate`
- Payload содержит `_type` и `slug.current`
- Маршрут вызывает `revalidateTag('articles')`
- Секрет: env var `SANITY_REVALIDATE_SECRET`
- Env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_TOKEN`, `SANITY_REVALIDATE_SECRET`

---

## 7. SEO

- `generateMetadata()` на каждой странице
- Статьи: метаданные из Sanity (`seoTitle` / `seoDescription`, fallback на `title` / `excerpt`)
- Open Graph: title, description, `og-image.jpg` по умолчанию, обложка статьи для `/stati/[slug]`
- `sitemap.xml` — автогенерация через `app/sitemap.ts` (статические роуты + slugи из Sanity)
- `robots.txt` — через `app/robots.ts`
- `generateStaticParams` для `/stati/[slug]` (SSG)

---

## 8. Контактная форма

- **Компонент:** `ContactForm.tsx` — поля: имя, Telegram/email, тема (select), сообщение, honeypot
- **API route:** `POST /api/contact` → валидация → Resend SDK → письмо на `info@archetype-center.ru`
- **Rate limiting:** in-process счётчик в Route Handler (Node.js runtime) — per-instance, достаточно для малонагруженного сайта. При необходимости усилить — Upstash Redis + `@upstash/ratelimit`.
- **Env vars:** `RESEND_API_KEY`, `CONTACT_EMAIL=info@archetype-center.ru`

---

## 9. Ассеты

- **Favicon:** нужно получить от клиента (логотип центра) или создать на основе буквы «А» в терракотовом
- **OG-изображение:** создать статичный `/public/og-image.jpg` (1200×630, warm design, логотип + слоган)
- **Фото команды:** запросить у клиента (Тимур, Катерина); fallback — инициалы в цветном круге

---

## 10. Деплой

1. `git push` → Vercel автодеплоит `main` в production
2. PR → preview URL
3. Env vars через Vercel Dashboard
4. Sanity webhook настраивается в Sanity Dashboard → `/api/revalidate`
5. Кастомный домен: настроить `archetype-center.ru` в Vercel DNS

---

## 11. Вне scope

- Интеграция платёжной системы (Tinkoff) — внешние ссылки на оплату
- Личный кабинет / авторизация
- Полноценная мультиязычность (только `/en` страница)
- Поиск по статьям
- Управление ценами через CMS (цены в `data.ts`, меняет разработчик)
