"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import type { GalleryCategory } from "@/types";
import { gallery, galleryCategories } from "@/data/gallery";
import { getStylist } from "@/data/stylists";
import { easeOutExpo } from "@/lib/motion";
import { Lightbox } from "./Lightbox";

type Filter = GalleryCategory | "all";

/** Filterable photo grid. Items glide into their new places; any photo opens the lightbox. */
export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  const items = filter === "all" ? gallery : gallery.filter((g) => g.category === filter);
  const filterName = galleryCategories.find((c) => c.id === filter)?.name;

  return (
    <>
      <div className="border-y border-line">
        <div role="group" aria-label="Filter gallery" className="wrap flex gap-2.5 overflow-x-auto py-4 [scrollbar-width:none] md:flex-wrap md:py-5">
          {galleryCategories.map((c) => (
            <button key={c.id} type="button" className="chip shrink-0" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === "all" ? `Showing all ${items.length} photos` : `Showing ${items.length} ${filterName} photos`}
      </p>

      <motion.ul layout className="wrap grid grid-cols-2 gap-x-[clamp(12px,1.6vw,24px)] gap-y-[clamp(28px,3vw,48px)] py-[clamp(40px,5vw,72px)] lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item, i) => {
            const stylist = getStylist(item.stylistId);
            const category = galleryCategories.find((c) => c.id === item.category)?.name;
            return (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: easeOutExpo }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  data-cursor="view"
                  aria-label={`View larger: ${item.caption}`}
                  className="group grid w-full gap-3.5 text-left"
                >
                  <span className="relative block aspect-[4/5] overflow-hidden bg-bone">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 31vw, 47vw"
                      placeholder="blur"
                      className="object-cover object-[50%_25%] transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                    <strong className="font-serif text-[17px] leading-tight font-normal sm:text-[21px]">{item.caption}</strong>
                    <span className="text-[14px] text-taupe">
                      {category} · by {stylist?.firstName}
                    </span>
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <Lightbox items={items} index={open} onClose={close} onChange={setOpen} />
    </>
  );
}
