import Link from "next/link";

export function Pagination({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex justify-center gap-2 mt-12">
      {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          href={`/stati/page/${p}`}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-semibold transition-all ${
            p === current
              ? "bg-terracotta text-white"
              : "bg-warm-white border border-beige text-brown-mid hover:border-terracotta hover:text-terracotta"
          }`}
        >
          {p}
        </Link>
      ))}
    </div>
  );
}
