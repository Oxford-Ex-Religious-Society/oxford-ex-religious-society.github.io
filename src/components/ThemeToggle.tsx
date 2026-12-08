"use client";

import { Moon, Sun } from "lucide-react";

/**
 * Light / dark switch. Shows a sun in light mode and a moon in dark mode.
 * The choice is saved in localStorage; with no saved choice the site follows
 * the device setting (see the inline script in layout.tsx).
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* storage blocked: the choice just won't persist */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn-ghost h-10 w-10 shrink-0 px-0 ${className}`}
      title="Switch between light and dark mode"
    >
      <Sun className="h-5 w-5 dark:hidden" aria-hidden />
      <Moon className="hidden h-5 w-5 dark:block" aria-hidden />
      <span className="sr-only dark:hidden">Light mode on. Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Dark mode on. Switch to light mode</span>
    </button>
  );
}
