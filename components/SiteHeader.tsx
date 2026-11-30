"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import type { Dictionary } from "@/content/dictionaries/en";

export function SiteHeader({ t }: { t: Dictionary["nav"]; name?: string }) {
  const pathname = usePathname();
  const items = [
    { href: "/", label: t.home, active: pathname === "/" },
    // Hidden on phones: the header has no room for a third link there
    { href: "/#about", label: t.about, active: false, wide: true },
    { href: "/projects", label: t.projects, active: pathname.startsWith("/projects") },
  ];
  return (
    <header className="wrap" style={{ viewTransitionName: "site-header" }}>
      <div className="rule-b flex items-center justify-between gap-4 py-2">
        <Link href="/" className="-ml-1 flex min-h-11 items-center whitespace-nowrap px-1 text-base font-medium tracking-tight">
          A. Fernández López
        </Link>
        <nav aria-label={t.menuLabel} className="flex items-center gap-x-4 sm:gap-x-5">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={i.active ? "page" : undefined}
              className={`mono ulink min-h-11 items-center ${"wide" in i ? "hidden sm:flex" : "flex"}`}
              style={{ paddingBottom: 0, backgroundPosition: "0 70%, 0 70%" }}
            >
              {i.label}
            </Link>
          ))}
          <ThemeToggle label={t.theme} />
        </nav>
      </div>
    </header>
  );
}
