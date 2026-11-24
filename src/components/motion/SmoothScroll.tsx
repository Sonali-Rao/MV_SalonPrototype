"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/**
 * On every route change, Lenis must be told where to be (it keeps its own scroll target):
 * the #anchor if the URL has one (e.g. /team#kabir), otherwise the top.
 */
function RouteScrollReset() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    if (!lenis) return;
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (!target) {
      lenis.scrollTo(0, { immediate: true, force: true });
      return;
    }
    // Wait a beat for images/layout, then glide to the section under the header.
    const t = window.setTimeout(() => lenis.scrollTo(target, { offset: -100, duration: 1.2, force: true }), 350);
    return () => window.clearTimeout(t);
  }, [pathname, lenis]);
  return null;
}

/** Buttery smooth scrolling — disabled entirely for reduced-motion users. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <RouteScrollReset />
      {children}
    </ReactLenis>
  );
}
