import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

const features = [
  { icon: "🎯", title: "Точная диагностика", desc: "Живое типирование — не тест, а экспертный анализ. Вероятность ошибки минимальна." },
  { icon: "💼", title: "Карьера и профессия", desc: "Понимание типа помогает выбрать деятельность, в которой вы будете успешны и не выгорите." },
  { icon: "❤️", title: "Отношения", desc: "Соционика описывает интертипные отношения — узнайте, с кем вам легко и почему." },
  { icon: "📈", title: "Личностный рост", desc: "Развивайтесь опираясь на сильные стороны своего типа, а не вопреки природе." },
];

export function WhatIsSocionics() {
  return (
    <section id="about" className="py-24 bg-warm-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel>Что такое соционика</SectionLabel>
            <h2 className="text-3xl md:text-4xl text-brown mb-6">
              Система понимания людей и отношений
            </h2>
            <p className="text-brown-mid leading-relaxed mb-4">
              Современная соционика — научная психологическая модель,
              описывающая 16 типов личности на основе различий в восприятии
              информации и принятии решений.
            </p>
            <p className="text-brown-mid leading-relaxed mb-8">
              В отличие от поверхностных тестов, настоящее типирование
              проводится живым экспертом. Знание типа помогает выбрать
              профессию, построить отношения и раскрыть потенциал.
            </p>
            <Button href="/stati" variant="ghost">
              Читать статьи о соционике →
            </Button>
          </div>

          <div className="flex flex-col gap-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex items-start gap-4 p-5 bg-cream border border-beige rounded-2xl hover:border-terracotta/40 hover:translate-x-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-terracotta/10 border border-terracotta/20 flex items-center justify-center text-xl flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-brown mb-1">{f.title}</h4>
                  <p className="text-sm text-brown-mid">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
