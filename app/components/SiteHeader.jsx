"use client";

import { useState } from "react";
import LanguageToggle from "./LanguageToggle";

const navItems = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="EFERATA IMPORT EXPORT PLC home">
        <span className="brand-mark">
          <img className="brand-logo" src="/images/new logo.png" alt="EFERATA IMPORT EXPORT PLC logo" />
        </span>
        <span>EFERATA</span>
      </a>

      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>

      <div className="nav-actions">
        <LanguageToggle />
        <a className="nav-cta" href="/contact"><span className="nav-cta-full">Get Export Quote</span><span className="nav-cta-short">Get Quote</span></a>
        <button
          className="mobile-menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`mobile-nav ${isMenuOpen ? "is-open" : ""}`} id="mobile-navigation" aria-label="Mobile navigation">
        {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setIsMenuOpen(false)}>{label}</a>)}
      </nav>
    </header>
  );
}
