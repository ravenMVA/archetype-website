import { services } from "@/lib/data";
import { ServiceCard } from "@/components/pages/ServiceCard";
import { SectionLabel } from "@/components/shared/SectionLabel";
import { Button } from "@/components/shared/Button";

const PREVIEW_IDS = ["online", "career", "questionnaire"];

export function ServicesPreview() {
  const preview = PREVIEW_IDS.map((id) => services.find((s) => s.id === id)!);
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <SectionLabel>Услуги</SectionLabel>
          <h2 className="text-3xl md:text-4xl text-brown mb-4">Типирование и консультации</h2>
          <p className="text-brown-mid max-w-xl mx-auto">Выберите формат. Все данные строго конфиденциальны.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {preview.map((s) => <ServiceCard key={s.id} service={s} />)}
        </div>
        <div className="text-center">
          <Button href="/tipirovanie" variant="outline">Все услуги и цены →</Button>
        </div>
      </div>
    </section>
  );
}
