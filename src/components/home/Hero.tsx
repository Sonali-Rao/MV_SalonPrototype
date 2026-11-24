"use client";

import { getImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { images } from "@/data/images";
import { useIntroDone } from "@/lib/intro";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "@/components/ui/Button";

const ALT = "A client relaxing during a slow, unhurried appointment at Maison Velour";

/**
 * Full-screen hero. Art-directed: a landscape hair-wash scene on desktop,
 * a portrait on phones. Text waits for the intro, then rises; the photo drifts
 * slower than the page (parallax).
 */
export function Hero() {
  const introDone = useIntroDone();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 260]);

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ alt: ALT, src: images.heroDesktop, sizes: "100vw", quality: 80 });
  const { props: mobileImg } = getImageProps({
    alt: ALT,
    src: images.heroMobile,
    sizes: "100vw",
    quality: 75,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section
      aria-label="Introduction"
      data-tone="light"
      className="relative flex h-svh min-h-[620px] flex-col justify-end overflow-hidden pb-[clamp(28px,5vh,48px)] text-ivory"
    >
      <motion.div className="absolute inset-x-0 -top-[8%] bottom-0" style={reduce ? undefined : { y }}>
        <picture className="block h-full w-full">
          <source media="(min-width: 821px)" srcSet={desktopSrcSet} sizes="100vw" />
          {/* Art direction needs <picture>; getImageProps keeps Next's optimisation. */}
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
          <img {...mobileImg} className="h-full w-full scale-[1.04] object-cover object-[50%_30%]" />
        </picture>
      </motion.div>

      {/* Scrim: keeps the headline readable on any photo (AA contrast). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(26_19_16/.55)_0%,rgb(26_19_16/.1)_28%,rgb(26_19_16/.35)_55%,rgb(26_19_16/.85)_100%),linear-gradient(90deg,rgb(26_19_16/.45),transparent_65%)]"
      />

      <div className="wrap label absolute inset-x-0 top-[calc(var(--nav-h)+20px)] flex justify-between">
        <span>Quiet Luxury · Since 2019</span>
        <span className="max-md:hidden">Indiranagar, Bengaluru</span>
      </div>

      <div className="wrap relative">
        <LineReveal
          as="h1"
          play={introDone}
          className="display mb-[clamp(28px,5vh,56px)] [text-shadow:0_2px_30px_rgb(26_19_16/.35)]"
          lines={["Unhurried *beauty,*", "done properly."]}
        />
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal play={introDone} delay={0.4}>
            <p className="max-w-[40ch] text-[17px] font-medium">
              A salon for hair, skin and nails in Indiranagar. Unhurried appointments, honest advice and beautifully finished work.
            </p>
          </Reveal>
          <Reveal play={introDone} delay={0.5}>
            <Magnetic>
              <ButtonLink href="/book" variant="light">
                Book an appointment
              </ButtonLink>
            </Magnetic>
          </Reveal>
          <span className="label hidden items-center gap-3 md:flex" aria-hidden="true">
            <span className="scroll-line" />
            Scroll
          </span>
        </div>
      </div>
    </section>
  );
}
