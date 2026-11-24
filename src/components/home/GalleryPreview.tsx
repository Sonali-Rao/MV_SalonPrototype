"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { gallery } from "@/data/gallery";
import { getStylist } from "@/data/stylists";
import type { GalleryItem } from "@/types";
import { Lightbox } from "@/components/gallery/Lightbox";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";

const featured = gallery.slice(0, 3);

/** "(05) Recent work" — one large image and two stacked, each opens the lightbox. */
export function GalleryPreview() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section aria-labelledby="work-heading" className="section wrap">
      <div className="mb-[clamp(40px,6vw,88px)] grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <SectionLabel index="05" className="md:col-span-2">
          Gallery
        </SectionLabel>
        <LineReveal id="work-heading" className="h2" lines={["Recent *work*"]} />
        <LinkArrow href="/gallery" className="justify-self-start">
          View gallery
        </LinkArrow>
      </div>

      <div className="grid gap-[clamp(12px,1.6vw,24px)] md:grid-cols-[7fr_5fr]">
        <Tile item={featured[0]} onOpen={() => setOpen(0)} className="aspect-[4/5]" sizes="(min-width: 768px) 56vw, 100vw" />
        <div className="grid grid-cols-2 gap-[clamp(12px,1.6vw,24px)] md:grid-cols-1 md:grid-rows-2">
          <Tile item={featured[1]} onOpen={() => setOpen(1)} className="aspect-[3/4] md:aspect-auto" sizes="(min-width: 768px) 40vw, 50vw" compact delay={0.1} />
          <Tile item={featured[2]} onOpen={() => setOpen(2)} className="aspect-[3/4] md:aspect-auto" sizes="(min-width: 768px) 40vw, 50vw" compact delay={0.2} />
        </div>
      </div>

      <Lightbox items={featured} index={open} onClose={close} onChange={setOpen} />
    </section>
  );
}

type TileProps = { item: GalleryItem; onOpen: () => void; className: string; sizes: string; compact?: boolean; delay?: number };

function Tile({ item, onOpen, className, sizes, compact, delay = 0 }: TileProps) {
  const stylist = getStylist(item.stylistId);
  return (
    <Reveal delay={delay} className="h-full">
      <button
        type="button"
        onClick={onOpen}
        data-cursor="view"
        aria-label={`View larger: ${item.caption}`}
        className={`group relative block h-full w-full overflow-hidden text-left ${className}`}
      >
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover object-[50%_25%] transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]"
        />
        <span className="absolute bottom-2 left-2 grid max-w-[calc(100%-16px)] bg-ivory px-3 py-2 text-[13px] leading-snug text-espresso md:bottom-4 md:left-4 md:px-3.5 md:py-2.5">
          <strong className="text-[14px] font-semibold">{item.caption}</strong>
          <span className={compact ? "text-taupe max-md:hidden" : "text-taupe"}>by {stylist?.firstName}</span>
        </span>
      </button>
    </Reveal>
  );
}
