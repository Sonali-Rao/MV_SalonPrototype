"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "motion/react";
import clsx from "clsx";
import { easeLuxe, easeOutExpo } from "@/lib/motion";

type Props = {
  src: StaticImageData;
  alt: string;
  /** Required: tells the browser which image width to download. */
  sizes: string;
  /** Wrapper classes — must give the wrapper a size (e.g. aspect-[4/5]). */
  className?: string;
  imgClassName?: string;
  delay?: number;
  priority?: boolean;
};

/**
 * Image revealed by a curtain wipe from below, with a slow settle-in zoom.
 *
 * Structure matters: the OUTER element is what we watch for "in view", and it is
 * never clipped. The clip-path lives on an INNER layer. (Chrome's
 * IntersectionObserver treats a fully clipped element as invisible, so watching the
 * clipped element itself would never fire and the image would stay hidden.)
 */
export function CurtainImage({ src, alt, sizes, className, imgClassName, delay = 0, priority }: Props) {
  const reduce = useReducedMotion();
  const img = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      placeholder="blur"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={clsx("object-cover", imgClassName)}
    />
  );

  if (reduce) return <div className={clsx("relative overflow-hidden", className)}>{img}</div>;

  return (
    <motion.div className={clsx("relative", className)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0%)" },
          show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.4, ease: easeLuxe, delay } },
        }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{
            hidden: { scale: 1.16 },
            show: { scale: 1, transition: { duration: 2, ease: easeOutExpo, delay } },
          }}
        >
          {img}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
