"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment, type ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p } as const;
type Tag = keyof typeof tags;

/** "What we *do*" → What we <em>do</em> — a tiny markup so headings stay plain strings. */
function renderLine(line: string): ReactNode {
  return line.split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}

type Props = {
  /** Each entry is one visual line (wrap words in *asterisks* for italics). Lines slide up one after another. */
  lines: string[];
  as?: Tag;
  id?: string;
  className?: string;
  delay?: number;
  /** Controlled mode (used by the hero, which waits for the intro). */
  play?: boolean;
};

/**
 * Editorial headline reveal: each line rises from behind a mask.
 * Screen readers get the full heading as normal text.
 */
export function LineReveal({ lines, as = "h2", id, className, delay = 0, play }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Plain = as;
    return (
      <Plain id={id} className={className}>
        {lines.map((line, i) => (
          <Fragment key={i}>
            <span className="block">{renderLine(line)}</span>
            {i < lines.length - 1 && " "}
          </Fragment>
        ))}
      </Plain>
    );
  }

  const MotionTag = tags[as] as typeof motion.h2;
  const trigger =
    play === undefined
      ? { whileInView: "show", viewport: { once: true, amount: 0.5 } }
      : { animate: play ? "show" : "hidden" };

  return (
    <MotionTag id={id} className={className} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <motion.span
              className="block"
              variants={{
                hidden: { y: "110%" },
                show: { y: "0%", transition: { duration: 1.1, ease: easeOutExpo, delay: delay + i * 0.12 } },
              }}
            >
              {renderLine(line)}
            </motion.span>
          </span>
          {/* Space between lines so screen readers don't run words together. */}
          {i < lines.length - 1 && " "}
        </Fragment>
      ))}
    </MotionTag>
  );
}
