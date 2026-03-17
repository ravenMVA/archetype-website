import { Button } from "@/components/shared/Button";
import type { Course } from "@/lib/types";

export function CourseCard({ course }: { course: Course }) {
  return (
    <div className="bg-warm-white border border-beige rounded-3xl overflow-hidden hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Gradient header */}
      <div className="p-8 min-h-40 bg-gradient-to-br from-terracotta to-terracotta-dark flex flex-col justify-end">
        {course.popular && (
          <span className="self-start text-xs font-semibold uppercase tracking-wider bg-white/20 text-white px-3 py-1 rounded-full mb-3">
            Популярное
          </span>
        )}
        <h3 className="font-bold text-white text-xl">{course.title}</h3>
        <p className="text-white/70 text-sm mt-1">{course.subtitle}</p>
      </div>

      {/* Meta info */}
      <div className="flex gap-4 px-8 py-4 border-b border-beige bg-cream">
        {course.meta.map((m) => (
          <div key={m.label} className="text-sm text-brown-mid">
            <span className="font-semibold text-brown">{m.value}</span>
          </div>
        ))}
      </div>

      {/* Features */}
      <ul className="px-8 py-6 flex flex-col gap-2 flex-1">
        {course.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-brown-mid">
            <span className="w-5 h-5 rounded-full bg-terracotta/10 text-terracotta flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
            {f}
          </li>
        ))}
      </ul>

      {/* Price + CTA */}
      <div className="px-8 pb-8 pt-4 border-t border-beige flex items-center justify-between gap-4">
        <div>
          {course.priceNote && <p className="text-xs text-brown-light mb-0.5">{course.priceNote}</p>}
          <p className="text-2xl font-black text-brown">{course.price}</p>
        </div>
        <Button href={course.href} external={course.href.startsWith("http")}>
          Подробнее
        </Button>
      </div>
    </div>
  );
}
