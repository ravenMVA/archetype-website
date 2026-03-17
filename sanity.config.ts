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
