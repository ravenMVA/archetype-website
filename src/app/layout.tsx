import React from "react";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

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
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={`${inter.variable} ${playfair.variable}`}>
      <body><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}
