"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/types";
import { getStylist } from "@/data/stylists";
import { pad2 } from "@/lib/format";
import { useDialog } from "@/lib/useDialog";

type Props = {
  items: GalleryItem[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

/** Full-screen image viewer: arrow keys, swipe, Escape; focus is trapped while open. */
export function Lightbox({ items, index, onClose, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  useDialog(open, ref, onClose, closeRef);

  const go = (step: number) => index !== null && onChange((index + step + items.length) % items.length);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items.length, onChange]);

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          data-tone="light"
          className="fixed inset-0 z-[140] grid grid-rows-[auto_1fr_auto] bg-ink/95 text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-[var(--gutter)] py-5">
            <span className="label max-sm:hidden">Maison Velour — Gallery</span>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image viewer" className="circle-btn ml-auto">
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>

          <div className="relative mx-[var(--gutter)] min-h-0" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <Image src={item.image} alt={item.alt} fill sizes="100vw" placeholder="blur" className="object-contain" />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-4 px-[var(--gutter)] py-5">
            <div aria-live="polite">
              <p className="font-serif text-[22px] leading-tight">
                {item.caption}
                <span className="text-taupe-light"> — by {getStylist(item.stylistId)?.firstName}</span>
              </p>
              <p className="label mt-1 text-taupe-light">
                {pad2(index + 1)} / {pad2(items.length)}
              </p>
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="circle-btn">
                <ArrowLeft size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="circle-btn">
                <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
