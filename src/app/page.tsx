import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { ServiceRows } from "@/components/home/ServiceRows";
import { Story } from "@/components/home/Story";
import { TeamStrip } from "@/components/home/TeamStrip";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Testimonials } from "@/components/home/Testimonials";
import { BookingCta } from "@/components/home/BookingCta";
import { LineReveal } from "@/components/motion/LineReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { LinkArrow } from "@/components/ui/LinkArrow";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />

      <section aria-labelledby="services-heading" className="pb-[clamp(88px,12vw,180px)]">
        <div className="wrap mb-[clamp(40px,6vw,88px)] grid items-end gap-6 md:grid-cols-[1fr_auto]">
          <SectionLabel index="02" className="md:col-span-2">
            Services
          </SectionLabel>
          <LineReveal id="services-heading" className="h2" lines={["What we *do*"]} />
          <LinkArrow href="/services" className="justify-self-start">
            Full menu &amp; prices
          </LinkArrow>
        </div>
        <ServiceRows />
      </section>

      <Story />
      <TeamStrip />
      <GalleryPreview />
      <Testimonials />
      <BookingCta />
    </>
  );
}
