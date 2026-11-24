"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { easeLuxe } from "@/lib/motion";

/**
 * Page transition. Next.js re-mounts template.tsx on every navigation, so an
 * espresso curtain covers the new page and lifts away. Skipped on the very first
 * page load (the intro handles that) and for reduced-motion users.
 */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  // Read once on mount: has the user already navigated client-side?
  const [isNavigation] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.nav === "1");

  useEffect(() => {
    document.documentElement.dataset.nav = "1";
  }, []);

  return (
    <>
      {isNavigation && !reduce && (
        <motion.div
          aria-hidden="true"
          className="dark pointer-events-none fixed inset-0 z-[120] grid place-items-center"
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: easeLuxe, delay: 0.1 }}
        >
          <Monogram className="text-6xl" />
        </motion.div>
      )}
      {children}
    </>
  );
}
