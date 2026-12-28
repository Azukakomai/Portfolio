import type { Ref } from "react";
import { brand, contactCta, navLinks } from "@/lib/content";
import styles from "./JourneyHeader.module.css";

const hiddenOnWide = new Set(["#highlights", "#skills"]);
const hiddenOnMedium = new Set(["#experience"]);

// Fades in with the hero; inert until it's mostly visible (journey.ts).
export default function JourneyHeader({
  ref,
}: {
  ref: Ref<HTMLElement>;
}) {
  return (
    <header ref={ref} className={styles.header} inert={true}>
      <nav className={styles.nav} aria-label="Main navigation">
        {navLinks
          .filter((link) => link.href !== "#contact")
          .map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                hiddenOnWide.has(link.href)
                  ? styles.hideWide
                  : hiddenOnMedium.has(link.href)
                    ? styles.hideMedium
                    : undefined
              }
            >
              {link.label}
            </a>
          ))}
      </nav>
      <a
        className={styles.brand}
        href="#top"
        aria-label={`${brand.name} home`}
      >
        <img src="/mark.svg" alt="" width="45" height="34" />
      </a>
      <a href={contactCta.href}>{contactCta.label}</a>
    </header>
  );
}
