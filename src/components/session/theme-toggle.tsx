"use client";

import { announce } from "@/lib/announce";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light";
    else delete root.dataset.theme;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice lasts for this visit only.
    }
    window.dispatchEvent(new Event("themechange"));
    announce(`${next === "light" ? "Light" : "Dark"} theme on`);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-accent"
    >
      <span className="sr-only">Switch between dark and light theme</span>
      <span className="in-data-[theme=light]:hidden">
        <SunIcon />
      </span>
      <span className="hidden in-data-[theme=light]:block">
        <MoonIcon />
      </span>
    </button>
  );
}
