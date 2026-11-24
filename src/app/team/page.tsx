import type { Metadata } from "next";
import { stylists } from "@/data/stylists";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { LineReveal } from "@/components/motion/LineReveal";
import { Reveal } from "@/components/motion/Reveal";
import { MemberProfile } from "@/components/team/MemberProfile";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the five artists of Maison Velour — cutting, colour, skin, grooming and bridal specialists in Indiranagar, Bengaluru.",
};

export default function TeamPage() {
  return (
    <>
      <PageHeader
        label="Our team"
        title={["The *artists*"]}
        lede="Five specialists, each with their own craft. Book with someone specific, or let us match you with the right person."
      />

      <div className="wrap pb-[clamp(40px,5vw,80px)]">
        {stylists.map((s, i) => (
          <MemberProfile key={s.id} stylist={s} index={i} />
        ))}
      </div>

      <section aria-labelledby="match-heading" className="section dark text-center">
        <div className="wrap grid justify-items-center gap-8">
          <LineReveal id="match-heading" className="h2" lines={["Not sure who", "to *book?*"]} />
          <Reveal>
            <p className="max-w-[44ch] text-taupe-light">
              Choose “First available” when you book and we’ll match you with the right artist for your service and time.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/book" variant="light">
              Book with first available
            </ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
