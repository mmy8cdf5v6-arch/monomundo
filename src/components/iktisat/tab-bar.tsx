"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, House, Landmark, Layers, Search } from "lucide-react";

const tabs = [
  { href: "/iktisat", label: "Bugün", Icon: House },
  { href: "/iktisat/dersler", label: "Dersler", Icon: BookOpen },
  { href: "/iktisat/tarih", label: "Tarih", Icon: Landmark },
  { href: "/iktisat/kartlar", label: "Kartlar", Icon: Layers },
  { href: "/iktisat/sozluk", label: "Sözlük", Icon: Search },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="ik-tabbar fixed inset-x-0 bottom-0 z-20"
      aria-label="Ana gezinme"
    >
      <ul className="mx-auto flex w-full max-w-3xl items-stretch justify-between px-2">
        {tabs.map(({ href, label, Icon }) => {
          const active =
            href === "/iktisat" ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className="ik-press flex flex-col items-center gap-1 rounded-2xl px-1 py-2 text-[11px] font-medium"
                style={{
                  color: active ? "var(--ik-accent)" : "var(--ik-muted)",
                }}
              >
                <Icon
                  size={21}
                  aria-hidden="true"
                  strokeWidth={active ? 2.4 : 1.8}
                />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
