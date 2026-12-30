"use client";

import { Sun, Moon } from "lucide-react";

import type { MouseEvent } from "react";

export function ThemeToggle() {
  const changeTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") {
      root.dataset.theme = "light";
    } else {
      delete root.dataset.theme;
    }
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private browsing, disabled cookies) —
      // the toggle still works for the session, it just won't persist.
    }
  };

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      changeTheme();
      return;
    }

    const root = document.documentElement;
    if (root.hasAttribute("data-theme-sweep")) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)),
    );
    root.style.setProperty("--sweep-origin", x + "px " + y + "px");
    root.style.setProperty("--sweep-radius", radius + "px");
    root.setAttribute("data-theme-sweep", "");
    const transition = document.startViewTransition(changeTheme);
    transition.finished.finally(() => {
      root.removeAttribute("data-theme-sweep");
      root.style.removeProperty("--sweep-origin");
      root.style.removeProperty("--sweep-radius");
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="relative flex size-9 items-center justify-center text-primary"
    >
      <Sun
        size={18}
        className="theme-icon theme-icon-sun absolute"
        aria-hidden
      />
      <Moon
        size={18}
        className="theme-icon theme-icon-moon absolute"
        aria-hidden
      />
    </button>
  );
}
