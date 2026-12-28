"use client";

import { useState, type CSSProperties } from "react";
import WorksWheel from "@/components/WorksWheel";
import { projects } from "@/lib/content";
import styles from "./ProjectCarousel.module.css";

export default function ProjectCarousel() {
  const [selected, setSelected] = useState(0);
  const p = projects[selected];
  const accent = (c: string) => ({ "--accent": c }) as CSSProperties;

  return (
    <div>
      <WorksWheel items={projects} onActive={setSelected} />
      <article className={styles.detail} style={accent(p.accent)} aria-live="polite">
        <p className={styles.category}>{p.category}</p>
        <h3>{p.title}</h3>
        <p className={styles.subtitle}>{p.subtitle}</p>
        <p>{p.description}</p>
        <a href={p.href} target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </article>
    </div>
  );
}
