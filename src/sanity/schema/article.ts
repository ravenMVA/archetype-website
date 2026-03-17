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
