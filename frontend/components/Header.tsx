"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";

export default function Header() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[id]"),
    );

    const updateActive = () => {
      const scrollY = window.scrollY;
      let current = "";

      for (const section of sections) {
        const top = section.offsetTop - 50;
        if (scrollY > top && scrollY <= top + section.offsetHeight) {
          current = section.id;
        }
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <header className="header" id="header">
      <div className="blob-animate" />

      <nav className="nav container-portfolio" aria-label="Primary">
        <a href="#" className="nav__logo focus-ring rounded-sm" aria-label="Azka home">
          Azka
        </a>
        <div className="nav__menu">
          <ul className="nav__list">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`nav__link focus-ring rounded-sm ${
                      isActive ? "active-link" : ""
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
