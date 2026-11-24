import Link from "next/link";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

/** Closing call to action: oversized headline + round magnetic button. */
export function BookingCta() {
  return (
    <section aria-labelledby="cta-heading" className="section dark text-center">
      <div className="wrap">
        <LineReveal
          id="cta-heading"
          className="text-[clamp(52px,8.4vw,144px)] [&_em]:text-gold"
          lines={["Reserve", "your *chair.*"]}
        />
        <Reveal>
          <p className="mx-auto mt-7 mb-12 max-w-[42ch] text-taupe-light">
            Choose a service, an artist and a time that suits you. It takes about a minute.
          </p>
        </Reveal>
        <Magnetic>
          <Link
            href="/book"
            className="group relative isolate inline-grid aspect-square w-[clamp(150px,14vw,200px)] place-items-center overflow-hidden rounded-full border border-gold text-[13px] font-semibold tracking-[0.14em] uppercase transition-colors duration-500 hover:text-ink"
          >
            <span aria-hidden="true" className="absolute inset-0 -z-10 scale-0 rounded-full bg-gold transition-transform duration-600 ease-luxe group-hover:scale-100" />
            Book now
          </Link>
        </Magnetic>
      </div>
    </section>
  );
}
