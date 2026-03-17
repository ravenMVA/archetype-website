// Static placeholder — will be upgraded to Sanity after Task 10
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
