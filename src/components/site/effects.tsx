import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Number that counts up from 0 when it scrolls into view. SSR renders the final value. */
export function CountUp({ value, duration = 1400 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / duration);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    setShown(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value, duration]);
  return (
    <span ref={ref} aria-label={String(value)}>
      {String(shown).padStart(2, "0")}
    </span>
  );
}

/** Thin primary-coloured bar under the header that tracks page scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />;
}

/**
 * One pointer listener for the whole site:
 * - moves the ambient cursor glow
 * - feeds --mx / --my to the `.spotlight` card under the pointer
 * Only runs for fine pointers (mouse / trackpad).
 */
export function PointerEffects() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    let target: Element | null = null;
    const paint = () => {
      frame = 0;
      glow.current?.style.setProperty("transform", `translate3d(${x}px, ${y}px, 0)`);
      const card = target?.closest<HTMLElement>(".spotlight");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${x - r.left}px`);
        card.style.setProperty("--my", `${y - r.top}px`);
      }
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element | null;
      glow.current?.classList.add("is-active");
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => glow.current?.classList.remove("is-active");
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={glow} className="cursor-glow" aria-hidden />;
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>_-";

/** Text that "decodes" from random glyphs into its real value. SSR renders the final text. */
export function ScrambleText({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduced = useReducedMotion();
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (reduced) {
      setOut(text);
      return;
    }
    let frame = 0;
    let start = 0;
    const duration = 900 + text.length * 18;
    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min(1, (now - start - delay) / duration);
      if (progress < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const settled = Math.floor(progress * text.length);
      setOut(
        text
          .split("")
          .map((c, i) =>
            i < settled || c === " " ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [text, delay, reduced]);
  return (
    <span className="scramble" aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
}

/** Endless horizontal ticker. Items are rendered twice so the loop is seamless. */
export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span key={`${item}-${i}`}>
          <i />
          {item}
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
