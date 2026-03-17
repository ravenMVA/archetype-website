"use client";
import Link from "next/link";
import { Button } from "@/components/shared/Button";

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export function MobileMenu({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  if (!open) return null;
  return (
    <div className="md:hidden fixed inset-0 z-40 bg-cream/97 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col gap-2 overflow-y-auto">
      {items.map((item) => (
        <div key={item.href}>
          <Link
            href={item.href}
            onClick={onClose}
            className="block py-3 px-4 rounded-xl text-base font-medium text-brown-mid hover:text-brown hover:bg-warm-white"
          >
            {item.label}
          </Link>
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onClose}
              className="block py-2 px-8 text-sm text-brown-light hover:text-brown"
            >
              {child.label}
            </Link>
          ))}
        </div>
      ))}
      <div className="mt-4 border-t border-beige pt-4">
        <Button href="/tipirovanie" className="w-full justify-center" onClick={onClose}>
          Записаться на типирование
        </Button>
      </div>
    </div>
  );
}
