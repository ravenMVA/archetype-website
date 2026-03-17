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
  // Always generate at least page 1
  const count = Math.max(total, 1);
  return Array.from({ length: count }, (_, i) => ({ page: String(i + 1) }));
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
          {articles.length === 0 ? (
            <p className="text-center text-brown-mid py-16">Статьи появятся здесь скоро.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((a: any) => <ArticleCard key={a._id} article={a} />)}
            </div>
          )}
          {total > 1 && <Pagination current={pageNum} total={total} />}
        </div>
      </section>
    </>
  );
}
