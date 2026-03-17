// src/components/shared/SectionLabel.tsx
import type { ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[rgba(196,113,74,0.1)] border border-[rgba(196,113,74,0.2)] text-terracotta text-xs font-semibold uppercase tracking-[0.1em] mb-5">
      {children}
    </div>
  );
}
