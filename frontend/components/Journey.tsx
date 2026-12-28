"use client";

import { Fragment, useEffect, useRef } from "react";
import { brand, journeyCopy } from "@/lib/content";
import { startJourney } from "@/lib/journey";
import JourneyHeader from "./JourneyHeader";
import styles from "./Journey.module.css";

// The pinned opening: a tall section whose sticky stage holds the shader canvas and the HTML layers above it.
export default function Journey() {
  const journey = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const header = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const portalCopy = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const parts = {
      journey: journey.current!,
      stage: stage.current!,
      canvas: canvas.current!,
      header: header.current!,
      intro: introRef.current!,
      hero: hero.current!,
      portalCopy: portalCopy.current!,
      note: note.current!,
      lines: [...introRef.current!.children] as HTMLElement[],
    };
    return startJourney(parts, brand.word, "/portal-river.webp");
  }, []);

  // id "top": the header's mark links here, the top of the page
  return (
    <section
      ref={journey}
      id="top"
      className={styles.journey}
      aria-label={journeyCopy.label}
    >
      <div ref={stage} className={styles.stage}>
        <canvas ref={canvas} className={styles.light} aria-hidden="true" />
        <JourneyHeader ref={header} />
        <div ref={introRef} className={styles.intro}>
          {journeyCopy.intro.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
        <div ref={hero} className={styles.hero}>
          <h1 className={styles.heroTitle}>{brand.word}</h1>
          <p className={styles.heroLine}>{journeyCopy.heroLine}</p>
        </div>
        <div ref={portalCopy} className={styles.portalCopy}>
          <p className={`${styles.aside} ${styles.left}`}>
            {lines(journeyCopy.portal.left)}
          </p>
          <h2 className={styles.portalTitle}>
            {lines(journeyCopy.portal.title)}
          </h2>
          <p className={`${styles.aside} ${styles.right}`}>
            {lines(journeyCopy.portal.right)}
          </p>
        </div>
        <div ref={note} className={styles.note}>
          {journeyCopy.scrollNote} <span>↓</span>
        </div>
      </div>
    </section>
  );
}

const lines = (parts: string[]) =>
  parts.map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <br />}
      {part}
    </Fragment>
  ));
