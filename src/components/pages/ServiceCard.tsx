import { Button } from "@/components/shared/Button";
import type { Service } from "@/lib/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <div className={`flex flex-col bg-warm-white border rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${service.featured ? "border-terracotta/40 bg-terracotta/5" : "border-beige"}`}>
      <div className="text-xs font-bold uppercase tracking-widest text-terracotta bg-terracotta/10 border border-terracotta/20 rounded-full px-3 py-1 self-start mb-4">
        {service.badge ?? "Услуга"}
      </div>
      <h3 className="text-xl font-bold text-brown mb-3">{service.title}</h3>
      <p className="text-brown-mid text-sm leading-relaxed mb-6 flex-1">{service.description}</p>
      <div className="mb-5">
        {service.priceFrom && <p className="text-xs text-brown-light uppercase tracking-wide mb-1">от</p>}
        <span className="text-3xl font-black text-brown">{service.price}</span>
        {service.priceOld && <span className="ml-3 text-sm text-brown-light line-through">{service.priceOld}</span>}
      </div>
      <ul className="flex flex-col gap-2 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm text-brown-mid border-b border-beige pb-2 last:border-b-0 last:pb-0">
            <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs flex-shrink-0">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <Button href={service.href} variant={service.featured ? "primary" : "outline"}>
        Записаться
      </Button>
    </div>
  );
}
