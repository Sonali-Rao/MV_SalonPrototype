import { images } from "@/data/images";
import { CurtainImage } from "@/components/motion/CurtainImage";
import { WordsReveal } from "@/components/motion/WordsReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** "(01) The Maison" — brand statement with two offset images. */
export function Statement() {
  return (
    <section aria-labelledby="maison-label" className="section wrap grid grid-cols-12 gap-x-6 gap-y-[clamp(48px,7vw,96px)]">
      <SectionLabel as="h2" index="01" id="maison-label" className="col-span-12">
        The Maison
      </SectionLabel>

      <WordsReveal
        className="col-span-12 font-serif text-[clamp(26px,3.2vw,50px)] leading-[1.25] tracking-[-0.01em] md:col-span-10 md:col-start-2 [&_em]:text-taupe"
        text="Maison Velour is a small salon where every appointment begins with a conversation. We listen first, recommend honestly and give your hair and skin the time they deserve —"
        emphasis="nothing rushed, nothing loud."
      />

      <CurtainImage
        src={images.salonInterior}
        alt="A stylist working on a client's hair in the salon's softly lit main room"
        sizes="(min-width: 768px) 40vw, 75vw"
        className="col-span-9 aspect-[4/5] md:col-span-5"
      />
      <figure className="col-span-8 col-start-5 md:col-span-4 md:col-start-8 md:mt-[clamp(80px,12vw,220px)]">
        <CurtainImage
          src={images.salonDetail}
          alt="A client running her hands through freshly styled long hair"
          sizes="(min-width: 768px) 32vw, 66vw"
          className="aspect-[3/4]"
          delay={0.15}
        />
        <figcaption className="label mt-4 text-taupe">Every visit starts with a consultation</figcaption>
      </figure>
    </section>
  );
}
