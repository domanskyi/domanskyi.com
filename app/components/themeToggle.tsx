"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";

const ThemeToggle = () => {
  const toggle = () => {
    const root = document.documentElement;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    // Resolve the current theme from the classes, falling back to the system.
    const isDark = root.classList.contains("dark")
      ? true
      : root.classList.contains("light")
        ? false
        : systemDark;
    const next = isDark ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.classList.toggle("light", next === "light");
    try {
      // Only remember an explicit override; if the choice matches the system
      // theme, drop it so the site keeps following the system setting.
      const system = systemDark ? "dark" : "light";
      if (next === system) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
  };

  // Both icons are always rendered and swapped with CSS, so server and client
  // markup match regardless of the resolved theme.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark and light theme"
      title="Toggle theme"
      className="flex items-center justify-center p-1 cursor-pointer"
    >
      <MoonIcon
        size={24}
        weight="light"
        aria-hidden="true"
        className="dark:hidden"
      />
      <SunIcon
        size={24}
        weight="light"
        aria-hidden="true"
        className="hidden dark:block"
      />
    </button>
  );
};

export { ThemeToggle };
