import type { Metadata } from "next";
import { courses, freeResources } from "@/lib/data";
import { CourseCard } from "@/components/pages/CourseCard";
import { PageHero } from "@/components/shared/PageHero";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Курсы",
  description: "Онлайн-курсы по соционике — от основ до экспертного уровня.",
};

export default function KursyPage() {
  return (
    <>
      <PageHero
        label="Обучение"
        title="Онлайн-курсы"
        subtitle="Изучайте соционику системно — от основ до экспертного уровня."
      />

      {/* Courses grid */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Free resources */}
      <section className="py-20 bg-warm-white border-t border-beige">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionLabel>Бесплатно</SectionLabel>
            <h2 className="text-2xl md:text-3xl text-brown">Бесплатные материалы</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {freeResources.map((r) => (
              <a
                key={r.href}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-cream border border-beige rounded-2xl p-5 hover:border-terracotta hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="text-2xl">{r.emoji}</span>
                <span className="text-sm font-semibold text-brown">{r.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl text-brown mb-4">Вопросы по курсам?</h2>
          <p className="text-brown-mid mb-6">Напишите нам, и мы поможем выбрать подходящий формат обучения.</p>
          <Button href="/kontakt" size="lg">Написать нам</Button>
        </div>
      </section>
    </>
  );
}
