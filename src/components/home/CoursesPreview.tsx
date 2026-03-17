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
              <div className="p-8 min-h-36 bg-gradient-to-br from-terracotta to-terracotta-dark flex flex-col justify-end">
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
