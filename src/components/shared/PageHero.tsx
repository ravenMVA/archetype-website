// src/components/shared/PageHero.tsx
import { SectionLabel } from "./SectionLabel";

interface PageHeroProps {
  label: string;
  title: string;
  subtitle?: string;
}

export function PageHero({ label, title, subtitle }: PageHeroProps) {
  return (
    <section className="pt-32 pb-16 bg-warm-white border-b border-beige">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <SectionLabel>{label}</SectionLabel>
        <h1 className="text-4xl md:text-5xl font-bold text-brown mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-brown-mid max-w-2xl mx-auto">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
