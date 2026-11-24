"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  /** Controlled mode: animate when true instead of on scroll-into-view. */
  play?: boolean;
};

/** Fade-and-rise on scroll. Renders a plain div when reduced motion is on. */
export function Reveal({ children, className, delay = 0, y = 28, play }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: easeOutExpo, delay } },
  };
  const trigger =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, amount: 0.2 } }
      : { animate: play ? "show" : "hidden" };

  return (
    <motion.div className={className} variants={variants} initial="hidden" {...trigger}>
      {children}
    </motion.div>
  );
}
