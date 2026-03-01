"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/icon";

const navItems = [
  { key: "home", label: "Home", href: "/" },
  { key: "projects", label: "Projects", href: "/projects" },
  { key: "skills", label: "Skills", href: "/skills" },
  {
    key: "case-studies",
    label: "Case Studies",
    href: "/case-studies"
  },
  { key: "experience", label: "Experience", href: "/experience" },
  { key: "contact", label: "Contact", href: "/contact" }
] as const;

type SiteHeaderProps = {
  active?: (typeof navItems)[number]["key"];
};

export function SiteHeader({ active }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-case-border-dark bg-case-background-dark/80 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-4 sm:h-20 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link className="flex min-w-0 items-center gap-2.5 sm:gap-3" href="/" onClick={() => setMenuOpen(false)}>
          <div className="relative h-9 w-9 overflow-hidden rounded-full border border-primary/40">
            <Image
              src="/hero.jpeg"
              alt="Paschal Okafor avatar"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <span className="truncate text-sm font-bold tracking-tight text-slate-100 sm:hidden">
            Paschal O.
          </span>
          <span className="hidden truncate text-base font-bold tracking-tight text-slate-100 sm:inline sm:text-xl">
            Paschal Okafor
          </span>
        </Link>

        <nav className="hidden items-center justify-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium transition-colors ${
                active === item.key ? "text-primary" : "text-slate-100 hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center justify-self-end rounded-lg border border-case-border-dark bg-case-surface-dark p-2 text-slate-200 transition-colors hover:border-primary/50 hover:text-primary lg:hidden"
        >
          <Icon name={menuOpen ? "close" : "menu"} className="text-lg" />
        </button>

        <div className="hidden justify-self-end lg:block" />
      </div>

        <div
          id="mobile-nav"
          className={cn(
            "lg:hidden overflow-hidden border-t border-case-border-dark bg-case-background-dark/95 transition-all duration-300",
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          )}
        >
        <nav className="mx-auto grid max-w-7xl grid-cols-1 gap-2 px-4 py-4 sm:grid-cols-2 sm:px-6">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "rounded-md border border-case-border-dark px-3 py-2 text-sm font-medium transition-colors",
                active === item.key
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "text-slate-100 hover:border-primary/40 hover:text-primary"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
