import { sanityClient } from "@/sanity/client";
import { ARTICLE_BY_SLUG_QUERY, ARTICLE_SLUGS_QUERY, ARTICLES_QUERY } from "@/sanity/queries";
import { ArticleBody } from "@/components/pages/ArticleBody";
import { ArticleCard } from "@/components/pages/ArticleCard";
import { Button } from "@/components/shared/Button";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

const categoryLabels: Record<string, string> = {
  osnovy: "Основы",
  kariera: "Карьера",
  otnosheniya: "Отношения",
  mify: "Мифы",
};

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
            <span className="text-xs font-semibold uppercase tracking-wider text-terracotta">
              {categoryLabels[article.category] ?? article.category}
            </span>
            <h1 className="text-3xl md:text-4xl text-brown mt-3 mb-4">{article.title}</h1>
            {article.author && (
              <p className="text-sm text-brown-mid">
                {article.author.name} · {new Date(article.publishedAt).toLocaleDateString("ru-RU")}
              </p>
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
