"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { pad2 } from "@/lib/format";
import { easeOutExpo } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** "(06) Kind words" — one quote at a time, manual controls only (no auto-advance). */
export function Testimonials() {
  const [i, setI] = useState(0);
  const go = (step: number) => setI((n) => (n + step + testimonials.length) % testimonials.length);
  const t = testimonials[i];

  return (
    <section aria-labelledby="testimonials-label" className="wrap grid grid-cols-12 gap-x-6 pb-[clamp(88px,12vw,180px)]">
      <div className="col-span-12 flex flex-wrap items-center gap-3">
        <SectionLabel as="h2" index="06" id="testimonials-label">
          Kind words
        </SectionLabel>
        <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-taupe uppercase">
          Demo testimonials
        </span>
      </div>

      <div className="col-span-12 mt-10 grid min-h-[clamp(240px,24vw,340px)] md:col-span-10 md:col-start-2" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
          >
            <blockquote className="font-serif text-[clamp(26px,3vw,46px)] leading-[1.25] tracking-[-0.01em]">
              <span aria-hidden="true" className="text-gold-ink">“</span>
              {t.quote}
              <span aria-hidden="true" className="text-gold-ink">”</span>
            </blockquote>
            <figcaption className="label mt-8 text-taupe">
              {t.name} — {t.service}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="col-span-12 mt-6 flex items-center gap-4 md:col-span-10 md:col-start-2">
        <button type="button" className="circle-btn" onClick={() => go(-1)} aria-label="Previous testimonial">
          <ArrowLeft size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <button type="button" className="circle-btn" onClick={() => go(1)} aria-label="Next testimonial">
          <ArrowRight size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <span className="label text-taupe">
          {pad2(i + 1)} / {pad2(testimonials.length)}
        </span>
      </div>
    </section>
  );
}
