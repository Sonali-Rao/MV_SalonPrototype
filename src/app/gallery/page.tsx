import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Bridal, makeup, hair, colour, nails and grooming work from Maison Velour in Indiranagar, Bengaluru.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        label="Gallery"
        title={["Recent *work*"]}
        lede="Bridal, makeup, hair, colour, nails and grooming from our chairs. Select any photo to see it larger."
      />
      <GalleryGrid />
      <section aria-labelledby="gallery-cta" className="section dark text-center">
        <div className="wrap grid justify-items-center gap-8">
          <LineReveal id="gallery-cta" className="h2" lines={["Seen a look", "you *love?*"]} />
          <Reveal>
            <p className="max-w-[44ch] text-taupe-light">Bring a screenshot to your consultation — we’ll tell you honestly how to make it work for your hair and skin.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/book" variant="light">
              Book a consultation
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
