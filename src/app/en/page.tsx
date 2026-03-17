import type { Metadata } from "next";
import { Button } from "@/components/shared/Button";

export const metadata: Metadata = {
  title: "Socionics Typing in English | Archetype Center",
  description: "Professional socionics and psychosophy typing online in English. Determine your psychological type with an expert.",
};

export default function EnPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terracotta/10 border border-terracotta/25 text-terracotta text-xs font-semibold uppercase tracking-widest mb-8">
            Archetype Center — Since 2011
          </div>
          <h1 className="text-4xl md:text-5xl text-brown mb-6">
            Socionics and Psychosophy.{" "}
            <em className="not-italic text-terracotta">What are they about?</em>
          </h1>
          <p className="text-lg text-brown-mid leading-relaxed mb-10 max-w-2xl mx-auto">
            Professional online typing in English. Understand your psychological type and unlock your potential.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/kontakt" size="lg">Book a Typing Session</Button>
            <Button href="mailto:info@archetype-center.ru" variant="outline" size="lg" external>
              info@archetype-center.ru
            </Button>
          </div>
        </div>
      </section>

      {/* Socionics */}
      <section className="py-20 bg-warm-white border-y border-beige">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-brown mb-4">Socionics</h2>
              <p className="text-brown-mid leading-relaxed mb-4">
                Socionics describes 16 psychological types based on how people process information.
                Types are determined by four pairs of preferences: Logic/Ethics, Intuition/Sensation,
                Extraversion/Introversion, and Rationality/Irrationality.
              </p>
              <p className="text-brown-mid leading-relaxed">
                Unlike personality tests, real socionics typing is performed by a live expert through
                interview and observation — not by a questionnaire. Your type is inborn and does not change.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-brown mb-4">Psychosophy</h2>
              <p className="text-brown-mid leading-relaxed mb-4">
                Psychosophy (Afanasiev typology) complements socionics by describing 24 types
                based on four priorities: Emotion, Physics, Will, and Logic.
              </p>
              <p className="text-brown-mid leading-relaxed">
                Together, socionics and psychosophy give a comprehensive picture of personality —
                how you think, feel, make decisions, and relate to others.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-brown mb-8 text-center">Online Typing in English</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "Online Typing", price: "from 10 000 ₽", desc: "Live video session. Expert determines your type in real time." },
              { title: "Typing + Career Guidance", price: "from 13 900 ₽", desc: "Full type analysis with focus on your professional path." },
            ].map((s) => (
              <div key={s.title} className="bg-warm-white border border-beige rounded-3xl p-8">
                <h3 className="font-bold text-brown text-lg mb-2">{s.title}</h3>
                <p className="text-brown-mid text-sm mb-4">{s.desc}</p>
                <p className="text-2xl font-black text-terracotta">{s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 text-center bg-warm-white border-t border-beige">
        <div className="max-w-xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-brown mb-4">Ready to determine your type?</h2>
          <p className="text-brown-mid mb-6">
            Contact us to book an online typing session in English.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/kontakt" size="lg">Contact Us</Button>
            <Button href="mailto:info@archetype-center.ru" variant="outline" size="lg" external>
              Email us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
