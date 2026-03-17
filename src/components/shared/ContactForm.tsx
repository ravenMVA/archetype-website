"use client";
import { useState } from "react";
import { Button } from "./Button";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    // Honeypot check
    if (data.website) { setStatus("sent"); return; }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setStatus(res.ok ? "sent" : "error");
  }

  if (status === "sent") {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">✅</div>
        <p className="text-brown font-semibold">Сообщение отправлено!</p>
        <p className="text-brown-mid text-sm mt-2">Мы ответим в течение дня.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {/* Honeypot */}
      <input name="website" type="text" className="hidden" tabIndex={-1} autoComplete="off" />

      {[
        { name: "name", label: "Ваше имя", type: "text", placeholder: "Иван Иванов", required: true },
        { name: "contact", label: "Telegram / Email", type: "text", placeholder: "@username или email@example.com", required: true },
      ].map((f) => (
        <div key={f.name}>
          <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">{f.label}</label>
          <input name={f.name} type={f.type} placeholder={f.placeholder} required={f.required}
            className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown placeholder:text-brown-light focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
          />
        </div>
      ))}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">Тема</label>
        <select name="subject"
          className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all"
        >
          <option value="">Выберите...</option>
          {["Онлайн-типирование","Профориентация","Стратегия жизни","Корпоративное типирование","Курс «Современная Соционика»","Курс «Развитие воли»","Другое"].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-brown-mid mb-2">Сообщение</label>
        <textarea name="message" rows={4} placeholder="Опишите ваш запрос..."
          className="w-full bg-cream border border-beige rounded-xl px-4 py-3 text-brown placeholder:text-brown-light focus:outline-none focus:border-terracotta focus:ring-2 focus:ring-terracotta/15 transition-all resize-none"
        />
      </div>

      <Button type="submit" disabled={status === "sending"} className="justify-center">
        {status === "sending" ? "Отправка..." : "Отправить сообщение"}
      </Button>

      {status === "error" && (
        <p className="text-red-600 text-sm text-center">Ошибка отправки. Напишите нам напрямую: info@archetype-center.ru</p>
      )}
    </form>
  );
}
