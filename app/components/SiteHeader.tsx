"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
  ["Home", "#top"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Certifications", "#certifications"],
  ["Resume", "/resume"],
  ["Contact", "#contact"],
];

export default function SiteHeader({ home = false }: { home?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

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
        <ThemeToggle />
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
        {navigation.map(([label, href]) => (
          <Link key={href} href={!home && href.startsWith("#") ? "/" + href : href} prefetch={href === "/resume" ? false : undefined} onClick={() => setMenuOpen(false)}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
