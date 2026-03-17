import { Button } from "@/components/shared/Button";

const SOCION_TYPES = ["ИЛЭ","СЭИ","ЭСЭ","ЛИИ","ЭИЭ","ЛСИ","СЛЭ","ИЭИ",
  "СЭЭ","ИЛИ","ЛИЭ","ЭСИ","ЛСЭ","ЭИИ","ИЭЭ","СЛИ"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Warm blob backgrounds */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-terracotta/8 blur-3xl -translate-x-1/2 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-brown-light/10 blur-3xl translate-x-1/3 translate-y-1/4 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta/10 border border-terracotta/25 text-terracotta text-xs font-semibold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-terracotta animate-pulse" />
            Центр современной соционики с 2011 года
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl text-brown mb-6">
            Узнай свой{" "}
            <em className="not-italic text-terracotta">
              психологический тип
            </em>
          </h1>

          <p className="text-lg md:text-xl text-brown-mid leading-relaxed mb-10 max-w-2xl">
            Профессиональное типирование, карьерное консультирование и
            онлайн-курсы. Помогаем понять себя и выстроить жизнь в согласии
            со своим психотипом.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Button href="/tipirovanie" size="lg">
              Пройти типирование
            </Button>
            <Button href="#about" variant="outline" size="lg">
              Узнать о соционике →
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-0">
            {[
              { num: "14+", label: "лет опыта" },
              { num: "14 000+", label: "клиентов" },
              { num: "200+", label: "курсов" },
              { num: "16", label: "типов личности" },
            ].map((s, i) => (
              <div
                key={s.label}
                className={`pr-8 pl-0 ${i > 0 ? "pl-8 border-l border-beige" : ""}`}
              >
                <div className="text-2xl font-black text-terracotta leading-none mb-1">
                  {s.num}
                </div>
                <div className="text-xs text-brown-light">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Type chips */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block">
          <div className="bg-warm-white border border-beige rounded-3xl p-6 w-72">
            <p className="text-xs text-brown-light uppercase tracking-widest mb-1">16 социотипов</p>
            <p className="font-bold text-brown mb-4">Определи свой тип</p>
            <div className="grid grid-cols-4 gap-2">
              {SOCION_TYPES.map((t) => (
                <div
                  key={t}
                  className="bg-cream border border-beige rounded-lg p-2 text-center text-xs font-semibold text-brown-mid hover:border-terracotta hover:text-terracotta transition-colors cursor-default"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
