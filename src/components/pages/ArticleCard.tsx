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
