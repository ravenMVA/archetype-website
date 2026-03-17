// src/components/shared/Button.tsx
import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-terracotta hover:bg-terracotta-dark text-white shadow-[0_4px_20px_rgba(196,113,74,0.3)] hover:shadow-[0_8px_32px_rgba(196,113,74,0.45)]",
  outline:
    "bg-transparent border border-beige hover:bg-warm-white text-brown",
  ghost:
    "bg-[rgba(196,113,74,0.1)] text-terracotta border border-[rgba(196,113,74,0.25)] hover:bg-[rgba(196,113,74,0.18)]",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-[var(--radius-btn)]",
  md: "px-6 py-3 text-[0.95rem] rounded-[var(--radius-btn)]",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  className = "",
  external,
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-semibold transition-all duration-300 cursor-pointer leading-none hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none";
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}
