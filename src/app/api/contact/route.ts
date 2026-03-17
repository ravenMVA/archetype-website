import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

// Simple in-process rate limiting (per-instance, sufficient for low-traffic site)
const ipCounts = new Map<string, { count: number; reset: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = ipCounts.get(ip);
  if (!entry || now > entry.reset) {
    ipCounts.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (entry.count >= 3) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const { name, contact, subject, message, website } = await req.json();

  // Honeypot
  if (website) return NextResponse.json({ ok: true });

  if (!name || !contact) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Archetype Contact <onboarding@resend.dev>",
    to: process.env.CONTACT_EMAIL ?? "info@archetype-center.ru",
    // NOTE: "onboarding@resend.dev" is Resend's sandbox sender — works only for
    // the account owner's email. For production, verify a custom domain at
    // resend.com/domains and replace with e.g. "noreply@archetype-center.ru"
    subject: `Новый запрос: ${subject || "без темы"}`,
    text: `Имя: ${name}\nКонтакт: ${contact}\nТема: ${subject}\n\n${message}`,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
