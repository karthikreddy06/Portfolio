"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

const navigation = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Certifications", "#certifications"],
  ["Resume", "#resume"],
  ["Contact", "#contact"],
];

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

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

  return (
    <header
      className="nav"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link href={home ? "#top" : "/"} className="brand" onClick={() => setMenuOpen(false)}>
        KR<span> / portfolio</span>
      </Link>
      <div className="nav-controls">
        <button className="theme-toggle" onClick={toggleTheme} type="button" aria-label="Toggle color theme">
          <Moon className="theme-moon" size={17} aria-hidden="true" />
          <Sun className="theme-sun" size={17} aria-hidden="true" />
        </button>
        <button
          ref={toggle}
          className="menubutton"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
      <nav id="site-navigation" className={menuOpen ? "navlist active" : "navlist"} aria-label="Main navigation">
        {navigation.map(([label, hash]) => (
          <Link key={hash} href={home ? hash : "/" + hash} onClick={() => setMenuOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
