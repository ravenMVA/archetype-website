import type { Metadata } from "next";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { contact } from "@/lib/data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Свяжитесь с центром «Архетип» для записи на типирование или консультацию.",
};

export default function KontaktPage() {
  return (
    <>
      <PageHero
        label="Контакты"
        title="Свяжитесь с нами"
        subtitle="Запишитесь на типирование или задайте вопрос. Отвечаем в течение дня."
      />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold text-brown mb-8">Как написать</h2>
              <div className="flex flex-col gap-4 mb-10">
                {[
                  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
                  { label: "Telegram", value: contact.telegram, href: contact.telegramHref },
                  { label: "ВКонтакте", value: contact.vk, href: contact.vkHref },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-5 bg-warm-white border border-beige rounded-2xl hover:border-terracotta hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brown-light mb-0.5">{c.label}</p>
                      <p className="font-semibold text-brown">{c.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="text-sm text-brown-mid space-y-2">
                <p>Нажимая «Отправить», вы соглашаетесь с <Link href="/privacy" className="text-terracotta underline">Политикой конфиденциальности</Link> и <Link href="/oferta" className="text-terracotta underline">Договором-офертой</Link>.</p>
              </div>
            </div>

            {/* Form */}
            <div className="bg-warm-white border border-beige rounded-3xl p-8">
              <h2 className="text-xl font-bold text-brown mb-6">Написать нам</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
