"use client";

import { Moon, Sun } from "lucide-react";

function swap() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Private windows can refuse storage. The theme still changes for this visit.
  }
}

/** The new theme wipes across the page. The moving edge is in tailwind.css under "Theme wipe". */
function toggle() {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) swap();
  else document.startViewTransition(swap);
}

export default function ThemeToggle() {
  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark" className="theme-toggle">
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  );
}
