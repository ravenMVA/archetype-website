import type { Metadata } from "next";
import { publicOffer } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Договор-оферта",
};

export default function OfertaPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-brown mb-8">Договор-оферта</h1>
        <div className="prose prose-stone max-w-none text-brown-mid leading-relaxed whitespace-pre-line">
          {publicOffer}
        </div>
      </div>
    </div>
  );
}
