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
