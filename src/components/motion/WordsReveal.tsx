"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  /** Optional closing phrase set in italic. */
  emphasis?: string;
  className?: string;
};

/** Paragraph whose words brighten in sequence as it scrolls into view. */
export function WordsReveal({ text, emphasis, className }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <p className={className}>
        {text} {emphasis && <em>{emphasis}</em>}
      </p>
    );
  }

  const words = text.split(" ");
  const emWords = emphasis ? emphasis.split(" ") : [];
  const word = (w: string, i: number) => (
    <motion.span
      key={i}
      className="inline"
      variants={{ hidden: { opacity: 0.2 }, show: { opacity: 1, transition: { duration: 0.6, delay: i * 0.022 } } }}
    >
      {w}{" "}
    </motion.span>
  );

  return (
    <motion.p className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
      {words.map(word)}
      {emWords.length > 0 && <em>{emWords.map((w, i) => word(w, words.length + i))}</em>}
    </motion.p>
  );
}
