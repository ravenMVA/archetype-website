import { Button } from "@/components/shared/Button";

export function CtaBanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-terracotta/15 to-brown-light/15 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_30%_50%,rgba(196,113,74,0.2),transparent)] pointer-events-none" />
      <div className="relative max-w-2xl mx-auto px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-5">Начните прямо сейчас</p>
        <h2 className="text-3xl md:text-4xl text-brown mb-4">Готовы узнать свой тип?</h2>
        <p className="text-brown-mid mb-8">Запишитесь на типирование к эксперту. Это изменит то, как вы понимаете себя и окружающих.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/tipirovanie" size="lg">Записаться на типирование</Button>
          <Button href="https://t.me/socionics24" variant="outline" size="lg" external>Написать в Telegram</Button>
        </div>
      </div>
    </section>
  );
}
