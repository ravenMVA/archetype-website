// src/lib/types.ts
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  priceFrom?: boolean;
  priceOld?: string;
  badge?: string;
  features: string[];
  href: string;
  featured?: boolean;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceNote?: string;
  features: string[];
  meta: { label: string; value: string }[];
  href: string;
  popular?: boolean;
  colorClass: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  stats: { value: string; label: string }[];
  colorClass: string;
}

export interface FreeResource {
  label: string;
  href: string;
  emoji: string;
}
