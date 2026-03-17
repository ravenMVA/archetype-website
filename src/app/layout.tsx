import React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Центр «Архетип» — Современная Соционика",
    template: "%s | Центр «Архетип»",
  },
  description:
    "Профессиональное типирование по современной соционике, карьерное консультирование и онлайн-курсы.",
  metadataBase: new URL("https://archetype-center.ru"),
  openGraph: {
    siteName: "Центр «Архетип»",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
