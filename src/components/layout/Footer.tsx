import Link from "next/link";
import { socials, contact } from "@/lib/data";

const footerLinks = {
  Услуги: [
    { label: "Онлайн-типирование", href: "/tipirovanie" },
    { label: "Профориентация", href: "/tipirovanie#proforientaciya" },
    { label: "Стратегия жизни", href: "/tipirovanie#strategiya" },
    { label: "Для бизнеса", href: "/tipirovanie#korporativnoe" },
    { label: "English typing", href: "/en" },
  ],
  Курсы: [
    { label: "Современная Соционика 2026", href: "/kursy" },
    { label: "Развитие воли", href: "/kursy#will" },
    { label: "Отношения и типы", href: "/kursy#relations" },
  ],
  Материалы: [
    { label: "Статьи", href: "/stati" },
    { label: "О нас", href: "/o-nas" },
    { label: "Контакты", href: "/kontakt" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-beige bg-warm-white pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-terracotta flex items-center justify-center text-white font-bold text-lg">
                А
              </div>
              <span className="font-bold text-brown text-lg">Архетип</span>
            </Link>
            <p className="text-sm text-brown-light leading-relaxed mb-6 max-w-xs">
              Центр современной соционики с 2011 года. Профессиональное типирование, курсы и консультации.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-cream border border-beige flex items-center justify-center text-brown-mid hover:text-brown hover:border-terracotta transition-all duration-200"
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold uppercase tracking-widest text-brown mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-brown-light hover:text-brown transition-colors duration-150"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-beige pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-brown-light">
            © 2011–2026 ИП Процкий Тимур Сергеевич. Все права защищены.
          </p>
          <div className="flex gap-4">
            {[
              { label: "Конфиденциальность", href: "/privacy" },
              { label: "Оферта", href: "/oferta" },
              { label: "Контакты", href: "/kontakt" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-brown-light hover:text-brown transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
