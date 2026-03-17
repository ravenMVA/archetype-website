import { team } from "@/lib/data";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

export function TeamPreview() {
  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Эксперты</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown">Кто вас типирует</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {team.map((m) => (
            <div key={m.id} className="flex gap-6 bg-cream border border-beige rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${m.colorClass} flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}>
                {m.initials}
              </div>
              <div>
                <h3 className="font-bold text-brown text-xl mb-1">{m.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-terracotta mb-3">{m.role}</p>
                <p className="text-sm text-brown-mid leading-relaxed mb-4">{m.bio}</p>
                <div className="flex gap-6">
                  {m.stats.map((s) => (
                    <div key={s.label}>
                      <div className="font-black text-terracotta text-lg leading-none">{s.value}</div>
                      <div className="text-xs text-brown-light">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button href="/o-nas" variant="outline">Подробнее о нас →</Button>
        </div>
      </div>
    </section>
  );
}
