"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useState, type PointerEvent } from "react";
import clsx from "clsx";
import { categories, lowestPriceIn } from "@/data/services";
import { formatINR, pad2 } from "@/lib/format";
import { easeLuxe } from "@/lib/motion";

/**
 * Editorial service list. On desktop (mouse), a photo of the hovered category
 * follows the cursor. Touch and keyboard users get the plain, fully usable list.
 */
export function ServiceRows() {
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 20, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 20, mass: 0.5 });

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 40);
    y.set(e.clientY - 190);
  };

  return (
    <>
      <ul className="wrap" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {categories.map((c, i) => (
          <li key={c.id} className="border-b border-line first:border-t">
            <Link
              href={`/services?category=${c.id}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="group grid grid-cols-[40px_1fr] items-center gap-x-6 gap-y-1.5 py-[clamp(22px,2.4vw,36px)] md:grid-cols-[64px_1.3fr_1.3fr_auto]"
            >
              <span className="text-[13px] tracking-[0.12em] text-taupe">{pad2(i + 1)}</span>
              <span className="font-serif text-[clamp(28px,3.4vw,54px)] leading-none tracking-[-0.02em] transition-transform duration-700 ease-out-expo group-hover:translate-x-4 group-hover:italic">
                {c.name}
              </span>
              <span className="col-start-2 max-w-[36ch] text-[16px] text-taupe md:col-start-auto">{c.blurb.split(". ")[0].replace(/\.$/, "")}.</span>
              <span className="col-start-2 text-[13px] font-semibold tracking-[0.1em] whitespace-nowrap uppercase md:col-start-auto">
                from {formatINR(lowestPriceIn(c.id))}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview — mouse only, decorative. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[380px] w-[300px] overflow-hidden [@media(pointer:fine)]:block"
        style={{ x, y }}
        initial={false}
        animate={{ clipPath: active === null ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 0.6, ease: easeLuxe }}
      >
        {categories.map((c, i) => (
          <Image
            key={c.id}
            src={c.image}
            alt=""
            fill
            sizes="300px"
            className={clsx("object-cover transition-opacity duration-400", active === i ? "opacity-100" : "opacity-0")}
          />
        ))}
      </motion.div>
    </>
  );
}
