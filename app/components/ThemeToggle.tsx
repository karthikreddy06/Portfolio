"use client";

import { Moon, Sun } from "lucide-react";

function toggleTheme() {
  const root = document.documentElement;
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;

  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // The theme stays active for this page when storage is unavailable.
  }
}

export default function ThemeToggle() {
  return (
    <button className="theme-toggle" onClick={toggleTheme} type="button" aria-label="Toggle color theme">
      <Moon className="theme-moon" size={17} aria-hidden="true" />
      <Sun className="theme-sun" size={17} aria-hidden="true" />
    </button>
  );
}
