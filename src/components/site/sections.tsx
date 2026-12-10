import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { d } from "@/lib/motion";
import { ScrambleText } from "./effects";
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function SectionHeading({
  label,
  title,
  text,
}: {
  label?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="section-heading">
      {label && <span className="eyebrow eyebrow-line">{label}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
/** Above-the-fold intro: animated with CSS so it is visible even before hydration. */
export function PageIntro({
  label,
  title,
  intro,
  text,
}: {
  label: string;
  title: string;
  intro: string;
  text: string;
}) {
  return (
    <section className="page-intro grid-texture animated-grid">
      <div className="intro-aurora" aria-hidden />
      <div className="container">
        <span className="eyebrow enter" style={d(0)}>
          <i />
          <ScrambleText text={label} />
        </span>
        <h1 className="preserve-lines enter" style={d(120)}>
          {title}
        </h1>
        <h3 className="enter" style={d(260)}>
          {intro}
        </h3>
        <p className="enter" style={d(380)}>
          {text}
        </p>
      </div>
    </section>
  );
}
