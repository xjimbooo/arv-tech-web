import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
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
      {label && <span className="eyebrow">{label}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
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
    <section className="page-intro grid-texture">
      <div className="container">
        <Reveal>
          <span className="eyebrow">
            <i />
            {label}
          </span>
          <h1 className="preserve-lines">{title}</h1>
          <h3>{intro}</h3>
          <p>{text}</p>
        </Reveal>
      </div>
    </section>
  );
}
