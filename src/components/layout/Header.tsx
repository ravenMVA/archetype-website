"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MobileMenu } from "./MobileMenu";
import { Button } from "@/components/shared/Button";

const navItems = [
  {
    label: "Типирование",
    href: "/tipirovanie",
    children: [
      { label: "Все услуги", href: "/tipirovanie" },
      { label: "Профориентация", href: "/tipirovanie#proforientaciya" },
      { label: "Стратегия жизни", href: "/tipirovanie#strategiya" },
      { label: "Для бизнеса", href: "/tipirovanie#korporativnoe" },
    ],
  },
  {
    label: "Курсы",
    href: "/kursy",
    children: [
      { label: "Все курсы", href: "/kursy" },
      { label: "Современная Соционика 2026", href: "/kursy#socionics" },
      { label: "Развитие воли", href: "/kursy#will" },
    ],
  },
  { label: "Статьи", href: "/stati" },
  { label: "О нас", href: "/o-nas" },
  { label: "English", href: "/en" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 ${
          scrolled
            ? "bg-cream/90 backdrop-blur-xl border-b border-beige shadow-sm"
            : ""
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-terracotta flex items-center justify-center text-white font-bold text-lg">
              А
            </div>
            <div>
              <div className="font-bold text-brown text-lg leading-tight tracking-tight">
                Архетип
              </div>
              <div className="text-brown-light text-[0.65rem] uppercase tracking-widest">
                Современная соционика
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-brown-mid hover:text-brown hover:bg-warm-white transition-all duration-200"
                >
                  {item.label}
                  {item.children && (
                    <span className="ml-1 text-[10px] opacity-60">▾</span>
                  )}
                </Link>
                {item.children && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-cream border border-beige rounded-2xl p-2 shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 rounded-xl text-sm text-brown-mid hover:text-brown hover:bg-warm-white transition-all duration-150"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + burger */}
          <div className="flex items-center gap-3">
            <Button href="/tipirovanie" size="sm" className="hidden md:inline-flex">
              Записаться
            </Button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="md:hidden w-10 h-10 flex flex-col justify-center gap-[5px] items-center rounded-lg bg-warm-white border border-beige"
              aria-label="Открыть меню"
            >
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-brown transition-all duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} items={navItems} />
    </>
  );
}
