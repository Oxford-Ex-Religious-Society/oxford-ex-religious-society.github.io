"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { joinNavItem, navigation, site } from "@/data/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

function normalise(path: string) {
  return path === "/" ? "/" : path.replace(/\/?$/, "/");
}

export function SiteHeader() {
  const pathname = normalise(usePathname() ?? "/");
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header role="banner" className="sticky top-0 z-40 border-b border-line/80 bg-parchment/90 backdrop-blur supports-[backdrop-filter]:bg-parchment/80">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3 rounded-md" aria-label={`${site.name} home page`}>
          <Logo className="h-9 w-9 shrink-0" />
          <span className="leading-tight">
            <span className="block font-serif text-[1.05rem] font-semibold text-navy">Oxford Ex-Religious</span>
            <span className="block text-[0.7rem] font-medium uppercase tracking-[0.2em] text-muted">Society</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-body transition-colors hover:bg-stone hover:text-navy aria-[current=page]:bg-stone aria-[current=page]:text-navy"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={joinNavItem.href}
            aria-current={isActive(joinNavItem.href) ? "page" : undefined}
            className="btn-primary ml-3"
          >
            Join / Register Interest
          </Link>
        </nav>

        <ThemeToggle />

        <button
          type="button"
          className="btn-ghost lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!open}
        className="border-t border-line bg-parchment lg:hidden"
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {[...navigation, joinNavItem].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="block rounded-lg px-3 py-3 text-base font-medium text-charcoal hover:bg-stone aria-[current=page]:bg-stone aria-[current=page]:text-navy"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
