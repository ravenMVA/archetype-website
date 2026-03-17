import type { Metadata } from "next";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { PageHero } from "@/components/shared/PageHero";
import { Button } from "@/components/shared/Button";
import { SectionLabel } from "@/components/shared/SectionLabel";

export const metadata: Metadata = {
  title: "Типирование",
  description: "Онлайн-типирование по соционике. Определите ваш психологический тип с экспертом.",
};

const steps = [
  { step: "01", title: "Запись", desc: "Выберите услугу и напишите нам в Telegram или по email. Мы предложим удобное время." },
  { step: "02", title: "Подготовка", desc: "Для видео-типирования: видеосвязь. Для анкеты: заполните анкету и пришлите нам." },
  { step: "03", title: "Типирование", desc: "Живое интервью или анализ анкеты. Эксперт определяет ваш тип через беседу." },
  { step: "04", title: "Результат", desc: "Получите развёрнутый разбор вашего типа, функций и практических рекомендаций." },
];

const paymentMethods = [
  { label: "Тинькофф (переводом)", desc: "По номеру телефона или карты" },
  { label: "QR-код", desc: "Оплата через мобильный банк" },
  { label: "Долями", desc: "Рассрочка на 4 платежа без процентов" },
  { label: "Иностранным клиентам", desc: "По договорённости через email" },
];

export default function TipirovaniyePage() {
  return (
    <>
      <PageHero
        label="Услуги"
        title="Типирование и консультации"
        subtitle="Профессиональное определение вашего соционического типа. Все форматы — конфиденциально."
      />

      {/* Services grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="kak-eto-rabotaet" className="py-20 bg-warm-white border-y border-beige">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionLabel>Процесс</SectionLabel>
            <h2 className="text-3xl md:text-4xl text-brown">Как это работает</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="relative">
                <div className="text-5xl font-black text-terracotta/20 leading-none mb-3">{s.step}</div>
                <h3 className="font-bold text-brown text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-brown-mid leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Confidentiality */}
      <section id="konfidencialnost" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-warm-white border border-beige rounded-3xl p-10 text-center">
            <div className="text-4xl mb-4">🔒</div>
            <SectionLabel>Конфиденциальность</SectionLabel>
            <h2 className="text-2xl md:text-3xl text-brown mb-4">Ваши данные в безопасности</h2>
            <p className="text-brown-mid leading-relaxed max-w-2xl mx-auto">
              Видеозаписи и материалы, которые вы присылаете для типирования, строго
              конфиденциальны. Они не публикуются, не передаются третьим лицам и не
              используются в рекламных целях без вашего письменного разрешения.
            </p>
          </div>
        </div>
      </section>

      {/* Payment methods */}
      <section className="py-20 bg-warm-white border-t border-beige">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionLabel>Оплата</SectionLabel>
            <h2 className="text-2xl md:text-3xl text-brown">Способы оплаты</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paymentMethods.map((p) => (
              <div key={p.label} className="bg-cream border border-beige rounded-2xl p-6 text-center">
                <h4 className="font-semibold text-brown mb-2">{p.label}</h4>
                <p className="text-sm text-brown-mid">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl text-brown mb-4">Готовы записаться?</h2>
          <p className="text-brown-mid mb-6">Напишите нам и мы подберём удобное время.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/kontakt" size="lg">Написать нам</Button>
            <Button href="https://t.me/socionics24" variant="outline" size="lg" external>Telegram</Button>
          </div>
        </div>
      </section>
    </>
  );
}
