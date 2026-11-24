"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { CategoryId } from "@/types";
import { categories, servicesIn } from "@/data/services";
import { formatDuration, formatINR, pad2 } from "@/lib/format";
import { easeOutExpo } from "@/lib/motion";

export type CategoryFilter = CategoryId | "all";

const isCategory = (v: string | null): v is CategoryId => categories.some((c) => c.id === v);
export const toFilter = (v: string | null): CategoryFilter => (isCategory(v) ? v : "all");

/**
 * Full service menu with a sticky category filter.
 * The chosen category is mirrored in the URL (?category=colour) so it can be shared,
 * without triggering a server round-trip.
 */
export function ServiceMenu({ initialCategory }: { initialCategory: CategoryFilter }) {
  const [active, setActive] = useState<CategoryFilter>(initialCategory);
  const shown = active === "all" ? categories : categories.filter((c) => c.id === active);

  const choose = (id: CategoryFilter) => {
    setActive(id);
    const url = id === "all" ? window.location.pathname : `${window.location.pathname}?category=${id}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div className="sticky top-[var(--nav-h)] z-20 border-y border-line bg-ivory/95 backdrop-blur-md">
        <div
          role="group"
          aria-label="Filter services by category"
          className="wrap flex gap-2.5 overflow-x-auto py-4 [scrollbar-width:none] md:flex-wrap md:py-5"
        >
          {[{ id: "all" as const, name: "All services" }, ...categories].map((c) => (
            <button key={c.id} type="button" className="chip shrink-0" aria-pressed={active === c.id} onClick={() => choose(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {active === "all" ? "Showing all services" : `Showing ${shown[0]?.name} services`}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          className="wrap"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.35, ease: easeOutExpo }}
        >
          {shown.map((c) => {
            const index = categories.indexOf(c);
            return (
              <section
                key={c.id}
                id={c.id}
                aria-labelledby={`cat-${c.id}`}
                className="grid scroll-mt-40 grid-cols-12 gap-x-6 gap-y-8 border-b border-line py-[clamp(56px,7vw,110px)] last:border-b-0"
              >
                <div className="col-span-12 grid content-start gap-4 lg:sticky lg:top-44 lg:col-span-4 lg:self-start">
                  <p className="label text-taupe">
                    {pad2(index + 1)} / {pad2(categories.length)}
                  </p>
                  <h2 id={`cat-${c.id}`} className="text-[clamp(38px,4.4vw,68px)]">
                    {c.name.includes("&") ? (
                      <>
                        {c.name.split("&")[0]}
                        <em>&amp;</em>
                        {c.name.split("&")[1]}
                      </>
                    ) : (
                      c.name
                    )}
                  </h2>
                  <p className="max-w-[36ch] text-taupe">{c.blurb}</p>
                  <div className="relative mt-3 hidden aspect-[4/3] max-w-[380px] overflow-hidden lg:block">
                    <Image src={c.image} alt={c.imageAlt} fill sizes="380px" placeholder="blur" className="object-cover" />
                  </div>
                </div>

                <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
                  {servicesIn(c.id).map((s) => (
                    <li key={s.id} className="grid grid-cols-[1fr_auto] gap-6 border-b border-line py-6 first:pt-0">
                      <div>
                        <h3 className="mb-2 text-[clamp(23px,2.1vw,31px)] leading-tight">{s.name}</h3>
                        <p className="text-taupe">{s.description}</p>
                      </div>
                      <div className="grid content-start justify-items-end gap-1.5 text-right">
                        <p className="font-serif text-[22px] leading-tight whitespace-nowrap">
                          {s.priceFrom && <span className="mr-1.5 font-sans text-[11px] font-semibold tracking-[0.14em] text-taupe uppercase">from</span>}
                          {formatINR(s.price)}
                        </p>
                        <p className="label text-taupe">{formatDuration(s.durationMin)}</p>
                        <Link href={`/book?service=${s.id}`} className="link-arrow mt-1.5 !text-[12px]">
                          Book<span className="sr-only"> {s.name}</span>
                          <ArrowRight aria-hidden="true" size={14} strokeWidth={1.6} />
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
