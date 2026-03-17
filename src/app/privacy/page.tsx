import type { Metadata } from "next";
import { privacyPolicy } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold text-brown mb-8">Политика конфиденциальности</h1>
        <div className="prose prose-stone max-w-none text-brown-mid leading-relaxed whitespace-pre-line">
          {privacyPolicy}
        </div>
      </div>
    </div>
  );
}
