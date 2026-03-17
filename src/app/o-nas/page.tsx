import type { Metadata } from "next";
import { team } from "@/lib/data";
import { TeamCard } from "@/components/pages/TeamCard";
import { PageHero } from "@/components/shared/PageHero";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "О нас",
  description: "Центр «Архетип» — команда экспертов по современной соционике с 2011 года.",
};

export default function ONasPage() {
  return (
    <>
      <PageHero
        label="О центре"
        title="Команда экспертов"
        subtitle="Помогаем людям понять себя и других с 2011 года."
      />

      {/* Team cards */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {team.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </section>

      {/* Center history */}
      <section className="py-20 bg-warm-white border-y border-beige">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionLabel>История</SectionLabel>
            <h2 className="text-2xl md:text-3xl text-brown">Центр с 2011 года</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {[
              { value: "14+", label: "лет работы" },
              { value: "14 000+", label: "клиентов" },
              { value: "200+", label: "авторских курсов" },
              { value: "16", label: "типов личности" },
            ].map((s) => (
              <div key={s.label} className="text-center bg-cream border border-beige rounded-2xl p-6">
                <div className="text-3xl font-black text-terracotta mb-2">{s.value}</div>
                <div className="text-sm text-brown-mid">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="text-brown-mid leading-relaxed text-center max-w-2xl mx-auto">
            Центр «Архетип» основан в 2011 году Тимуром Процким. За 14 лет мы провели
            тысячи типирований, разработали авторскую методику и создали учебную программу
            по современной соционике, которая обучает специалистов по всему миру.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl text-brown mb-4">Записаться на типирование</h2>
          <p className="text-brown-mid mb-6">Пройдите типирование у наших экспертов и узнайте свой тип.</p>
          <Button href="/tipirovanie" size="lg">Выбрать услугу</Button>
        </div>
      </section>
    </>
  );
}
