"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only ring cursor that follows the pointer with a little lag.
 * Grows over links/buttons and shows "View" over elements with data-cursor="view".
 * The native cursor stays visible, so nothing is lost if this fails.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !fine || reduce) return;

    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.dataset.visible = "true";
    };
    const onOver = (e: MouseEvent) => {
      const t = (e.target as Element).closest("a, button, label, [data-cursor]");
      el.dataset.mode = t?.getAttribute("data-cursor") === "view" ? "view" : t ? "hover" : "";
      el.dataset.tone = (e.target as Element).closest(".dark, [data-tone='light']") ? "light" : "";
    };
    const onLeave = () => (el.dataset.visible = "false");

    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-visible="false"
      className="pointer-events-none fixed top-0 left-0 z-[180] -mt-[17px] -ml-[17px] hidden size-[34px] place-items-center rounded-full border border-espresso text-[10px] font-semibold tracking-[0.16em] text-ivory uppercase opacity-0 transition-[width,height,margin,background-color,border-color,opacity] duration-400 ease-out-expo data-[visible=true]:opacity-100 data-[mode=hover]:-mt-7 data-[mode=hover]:-ml-7 data-[mode=hover]:size-14 data-[mode=hover]:border-gold data-[mode=view]:-mt-11 data-[mode=view]:-ml-11 data-[mode=view]:size-22 data-[mode=view]:border-espresso data-[mode=view]:bg-espresso data-[tone=light]:border-ivory [@media(pointer:fine)]:grid"
    >
      <span className="opacity-0 transition-opacity [[data-mode=view]>&]:opacity-100">View</span>
    </div>
  );
}
