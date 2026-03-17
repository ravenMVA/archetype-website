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
