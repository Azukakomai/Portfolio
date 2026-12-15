"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type RevealOrigin = "top" | "bottom" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  className?: string;
  origin?: RevealOrigin;
  delay?: number;
  duration?: number;
  distance?: number;
};

const originOffsets: Record<RevealOrigin, (distance: number) => string> = {
  top: (distance) => `translate3d(0, -${distance}px, 0)`,
  bottom: (distance) => `translate3d(0, ${distance}px, 0)`,
  left: (distance) => `translate3d(-${distance}px, 0, 0)`,
  right: (distance) => `translate3d(${distance}px, 0, 0)`,
};

/**
 * Mirrors the original ScrollReveal configuration: origin top, 60px distance,
 * 2000ms duration, 300ms delay, resetting when an element leaves the viewport.
 */
export default function Reveal({
  children,
  className,
  origin = "top",
  delay = 300,
  duration = 2000,
  distance = 60,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setReducedMotion(true);
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties = reducedMotion
    ? { opacity: 1, transform: "none" }
    : {
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : originOffsets[origin](distance),
        transition: `opacity ${duration}ms cubic-bezier(0.5, 0, 0, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.5, 0, 0, 1) ${delay}ms`,
        willChange: visible ? "auto" : "opacity, transform",
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
