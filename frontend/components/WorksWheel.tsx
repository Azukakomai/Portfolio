"use client";

// A project index built as a wheel you turn. 0 is the ring, 1 is the drum with
// item 0 at the front, and each whole number after that is one more item.
// Ported from Tailwind to a CSS module. Changes: View is always shown on the
// front card, clicks survive dragging, and touch turns the wheel sideways.
import * as React from "react";
import styles from "./WorksWheel.module.css";

export interface WorksWheelItem { title: string; image: string; href?: string; accent?: string; ratio?: number }

const CARD_H = 0.56, CARD_RATIO = 2.03, STEP = 40, DRUM = 2.22, LENS = 2.7;
const RING_R = 1.14, BOW = 1.82, CULL = 1.6;
const WHEEL_UNITS = 900, DRAG_UNITS = 420, SETTLE = 140, EASE = 0.12;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const rad = (deg: number) => (deg * Math.PI) / 180;

export default function WorksWheel({ items, label = "Works ’26", action = "View", onActive }: { items: WorksWheelItem[]; label?: string; action?: string; onActive?: (i: number) => void }) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cards = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const turn = React.useRef(0);
  const target = React.useRef(0);
  const drag = React.useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const dragged = React.useRef(false);
  const settling = React.useRef(0);
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState({ w: 0, h: 0 });
  const count = items.length;
  const last = Math.max(count - 1, 0);

  React.useEffect(() => {
    const el = stageRef.current!;
    const ro = new ResizeObserver(() => setStage({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const m_ = React.useMemo(() => {
    const { w, h } = stage;
    const narrow = w < 700;
    const cardW = Math.min(h * CARD_H * CARD_RATIO, w * (narrow ? 0.94 : 0.7));
    const cardH = cardW / CARD_RATIO;
    const ringR = Math.min(cardH * RING_R, w * 0.34, h * 0.37);
    const ringScale = clamp((((2 * Math.PI * ringR) / count) * 1.05) / (cardW || 1), 0.16, 1);
    return { cardW, cardH, ringR, ringScale, drumR: cardH * DRUM, bow: narrow ? 0 : cardH * BOW, depth: cardH * LENS };
  }, [stage, count]);

  React.useEffect(() => {
    if (!stage.h) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { ringR, ringScale, drumR, bow } = m_;
    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const gap = target.current - turn.current;
      turn.current = Math.abs(gap) < 0.0005 || reduced ? target.current : turn.current + gap * EASE;
      const m = clamp(turn.current, 0, 1);
      const pos = Math.max(0, turn.current - 1);
      wheelRef.current!.style.transform = `translateZ(${-m * drumR}px)`;
      cards.current.forEach((card, i) => {
        if (!card) return;
        const d = i - pos, deg = d * STEP, ring = d * (360 / count);
        card.style.transform =
          `translateX(${-m * bow * (1 - Math.cos(rad(deg)))}px)` +
          ` rotateZ(${(1 - m) * ring}deg) translateY(${-(1 - m) * ringR}px)` +
          ` rotateX(${m * deg}deg) translateZ(${m * drumR}px)`;
        const hidden = m > 0.5 && Math.abs(d) > CULL;
        card.style.opacity = hidden ? "0" : "1";
        card.style.pointerEvents = hidden ? "none" : "auto";
        card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        (card.firstElementChild as HTMLElement).style.transform = `scale(${ringScale + (1 - ringScale) * m})`;
      });
      labelRef.current!.style.opacity = String(1 - m);
      setActive(clamp(Math.round(pos), 0, last));
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [m_, stage.h, count, last]);

  const to = React.useCallback((n: number) => { target.current = clamp(n, 0, last + 1); }, [last]);

  React.useEffect(() => {
    const el = stageRef.current!;
    const onWheel = (e: WheelEvent) => {
      const next = target.current + e.deltaY / WHEEL_UNITS;
      if (next > 0 && next < last + 1) e.preventDefault();
      to(next);
      clearTimeout(settling.current);
      settling.current = window.setTimeout(() => to(Math.round(target.current)), SETTLE);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => { el.removeEventListener("wheel", onWheel); clearTimeout(settling.current); };
  }, [to, last]);

  React.useEffect(() => onActive?.(active), [active, onActive]);
  const item = items[active];
  const end = () => {
    drag.current = null;
    if (target.current > 0) to(Math.round(target.current) || 1);
  };

  return (
    <section aria-label={label} className={styles.root} style={{ "--accent": item?.accent } as React.CSSProperties}>
      <div
        ref={stageRef}
        tabIndex={0}
        aria-label={`${label}. Use arrow keys to turn.`}
        className={styles.stage}
        style={{ perspective: `${m_.depth}px` }}
        onPointerDown={(e) => { dragged.current = false; drag.current = { x: e.clientX, y: e.clientY, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const delta = e.pointerType === "touch" ? d.x - e.clientX : d.y - e.clientY;
          if (!d.moved && Math.abs(delta) < 6) return;
          // capture only once it is a drag, so a plain click still reaches the link
          if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId);
          d.moved = dragged.current = true;
          to(target.current + delta / DRAG_UNITS * (e.pointerType === "touch" ? 2 : 1));
          d.x = e.clientX;
          d.y = e.clientY;
        }}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={() => { if (drag.current && !drag.current.moved) drag.current = null; }}
        onClickCapture={(e) => { if (dragged.current) e.preventDefault(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowRight") to(Math.round(target.current) + 1);
          else if (e.key === "ArrowUp" || e.key === "ArrowLeft") to(Math.round(target.current) - 1);
          else return;
          e.preventDefault();
        }}
      >
        <div ref={wheelRef} className={styles.wheel}>
          {items.map((it, i) => {
            // each card takes its picture's own shape, so nothing is cropped
            const width = m_.cardH * (it.ratio ?? CARD_RATIO);
            return (
            <a
              key={it.title}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              aria-label={`${action} ${it.title} on GitHub`}
              ref={(n) => { cards.current[i] = n; }}
              className={styles.card}
              data-front={i === active || undefined}
              style={{ width, height: m_.cardH, marginLeft: -width / 2, marginTop: -m_.cardH / 2 }}
            >
              <span className={styles.face}>
                <img src={it.image} alt="" draggable={false} />
                <span className={styles.view}>{action} ↗</span>
              </span>
            </a>
            );
          })}
        </div>
        <div ref={labelRef} className={styles.label}>{label}</div>
      </div>
      <ol className={styles.index}>
        {items.map((it, i) => (
          <li key={it.title}>
            <button type="button" aria-current={i === active || undefined} onClick={() => to(i + 1)}>{it.title}</button>
          </li>
        ))}
      </ol>
    </section>
  );
}
