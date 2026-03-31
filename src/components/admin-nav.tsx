"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { BarChart3, BookOpen, Layers3, Sparkles } from "lucide-react";

const navItems = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: BarChart3,
    match: (pathname: string) => pathname === "/admin",
  },
  {
    href: "/",
    label: "User portalyny gör",
    icon: Sparkles,
    match: () => false,
  },
  {
    href: "/courses",
    label: "Kurs katalogy",
    icon: BookOpen,
    match: (pathname: string) => pathname.startsWith("/courses"),
  },
  {
    href: "/departments",
    label: "Bölümler",
    icon: Layers3,
    match: (pathname: string) => pathname.startsWith("/departments"),
  },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-8 grid gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = item.match(pathname);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
              active
                ? "bg-sky-50 text-sky-800 ring-1 ring-sky-200"
                : "text-slate-700 hover:bg-slate-100"
            )}
          >
            <Icon
              className={clsx(
                "h-4 w-4",
                active ? "text-sky-700" : "text-sky-700"
              )}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
